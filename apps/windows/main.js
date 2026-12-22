const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('path');
const { fork } = require('child_process');
const { autoUpdater } = require('electron-updater');
const log = require('electron-log');

// ダイアログの文言
const messages = {
  ja: {
    updateTitle: 'アップデート準備完了',
    updateMessage: '新しいバージョンのダウンロードが完了しました。再起動してインストールしますか？',
    updateRestart: '再起動する',
    updateLater: '後で',
    startErrorTitle: 'SuguAnki を起動できませんでした',
    portInUse: 'ポート3000が他のアプリで使用されています。該当アプリを終了してから再度起動してください。'
  },
  en: {
    updateTitle: 'Update Ready',
    updateMessage: 'The new version has been downloaded. Restart now to install it?',
    updateRestart: 'Restart',
    updateLater: 'Later',
    startErrorTitle: 'SuguAnki could not start',
    portInUse: 'Port 3000 is being used by another app. Please close that app and start SuguAnki again.'
  }
};
// 画面が読み込まれるまではOSの言語、読み込み後はアプリの言語設定に従う
let appLang = null;
function t(key) {
  const lang = appLang || (app.getLocale().startsWith('ja') ? 'ja' : 'en');
  return messages[lang][key];
}

// Setup auto updater logger
autoUpdater.logger = log;
autoUpdater.logger.transports.file.level = 'info';

// Configure autoUpdater events
autoUpdater.on('error', (err) => {
  log.error('AutoUpdater Error: ', err);
});

autoUpdater.on('update-downloaded', async () => {
  if (mainWindow) appLang = (await readUiSettings()).lang;
  dialog.showMessageBox({
    type: 'info',
    title: t('updateTitle'),
    message: t('updateMessage'),
    buttons: [t('updateRestart'), t('updateLater')]
  }).then((result) => {
    if (result.response === 0) {
      autoUpdater.quitAndInstall();
    }
  });
});


let mainWindow;
let serverProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 640,
    height: 1032,
    x: 0,
    y: 0,
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // URLを開く際に、デフォルトのブラウザで開くようにフックする
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  // バックエンド（Express）の起動処理
  const isPackaged = app.isPackaged;
  let serverScriptPath;

  if (isPackaged) {
    // ビルド後の環境 (extraResourcesにコピーされたbackendを参照)
    serverScriptPath = path.join(process.resourcesPath, 'backend', 'server.js');
  } else {
    // 開発環境
    serverScriptPath = path.join(__dirname, '../../packages/backend/server.js');
  }

  // サーバーを子プロセスとして起動
  serverProcess = fork(serverScriptPath, [], {
    env: {
      ...process.env,
      ENV_FILE_PATH: path.join(app.getPath('userData'), '.env'),
      NODE_PATH: isPackaged ? path.join(process.resourcesPath, 'app.asar', 'node_modules') : process.env.NODE_PATH
    }
  });

  serverProcess.on('error', (err) => {
    log.error('バックエンドプロセスの起動に失敗しました。', err);
  });

  // サーバーの準備完了通知を待ってからUIを読み込む（通知が来ない場合は10秒後に読み込む）
  let uiLoaded = false;
  const loadUi = () => {
    if (uiLoaded || !mainWindow) return;
    uiLoaded = true;
    mainWindow.loadURL('http://localhost:3000');
  };
  const fallbackTimer = setTimeout(loadUi, 10000);

  serverProcess.on('message', (msg) => {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'ready') {
      clearTimeout(fallbackTimer);
      loadUi();
    } else if (msg.type === 'error') {
      clearTimeout(fallbackTimer);
      log.error('バックエンドサーバーの起動に失敗しました:', msg.message);
      const detail = msg.code === 'EADDRINUSE'
        ? t('portInUse')
        : msg.message;
      dialog.showErrorBox(t('startErrorTitle'), detail);
      app.quit();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

const fs = require('fs');
const { exec } = require('child_process');

function migrateFromAnkiLLM() {
  const newUserDataPath = app.getPath('userData');
  const oldUserDataPath = path.join(app.getPath('appData'), 'AnkiLLM');
  
  const newEnvPath = path.join(newUserDataPath, '.env');
  const oldEnvPath = path.join(oldUserDataPath, '.env');

  if (!fs.existsSync(newEnvPath) && fs.existsSync(oldEnvPath)) {
    try {
      if (!fs.existsSync(newUserDataPath)) {
        fs.mkdirSync(newUserDataPath, { recursive: true });
      }
      fs.copyFileSync(oldEnvPath, newEnvPath);
      log.info('Migrated .env from AnkiLLM to SuguAnki.');
    } catch (err) {
      log.error('Failed to migrate .env', err);
    }
  }

  // アプリ内設定 (localStorage: デッキ・モデル・カスタムフィールド・履歴など) の引き継ぎ
  // 画面は同じ http://localhost:3000 を読み込むので、フォルダごとコピーすればそのまま読める
  const oldLocalStorage = path.join(oldUserDataPath, 'Local Storage');
  const newLocalStorage = path.join(newUserDataPath, 'Local Storage');
  if (!fs.existsSync(newLocalStorage) && fs.existsSync(oldLocalStorage)) {
    try {
      fs.cpSync(oldLocalStorage, newLocalStorage, { recursive: true });
      log.info('Migrated Local Storage from AnkiLLM to SuguAnki.');
    } catch (err) {
      log.error('Failed to migrate Local Storage', err);
    }
  }

  // 旧 AnkiLLM のアンインストール (上記のコピーが終わってから実行する)
  const localAppData = path.join(app.getPath('appData'), '../Local');
  const oldUninstallerPath = path.join(localAppData, 'Programs', '@ankillmwindows', 'Uninstall AnkiLLM.exe');
  
  if (fs.existsSync(oldUninstallerPath)) {
    log.info('Found old AnkiLLM uninstaller. Running silently to clean up...');
    exec(`"${oldUninstallerPath}" /S`, (error, stdout, stderr) => {
      if (error) {
        log.error('Failed to uninstall AnkiLLM silently:', error);
      } else {
        log.info('Successfully uninstalled old AnkiLLM.');
      }
    });
  }
}

// 画面側の設定 (localStorage) を読み取る
async function readUiSettings() {
  try {
    return await mainWindow.webContents.executeJavaScript(`({
      lang: localStorage.getItem('suguanki_app_lang') || 'ja',
      allowPrerelease: localStorage.getItem('suguanki_allow_prerelease') === 'true'
    })`);
  } catch (err) {
    log.error('画面側の設定を読み取れませんでした。', err);
    return { lang: null, allowPrerelease: false };
  }
}

async function checkForUpdates() {
  const settings = await readUiSettings();
  autoUpdater.allowPrerelease = settings.allowPrerelease;
  autoUpdater.checkForUpdatesAndNotify();
}

// 二重起動された場合は、新しく起動せずに既存のウィンドウを前面に出す
const isFirstInstance = app.requestSingleInstanceLock();
if (!isFirstInstance) {
  app.quit();
}

app.on('second-instance', () => {
  if (!mainWindow) return;
  if (mainWindow.isMinimized()) mainWindow.restore();
  mainWindow.focus();
});

app.whenReady().then(() => {
  if (!isFirstInstance) return;
  migrateFromAnkiLLM();
  createWindow();

  // 設定は画面の読み込み後でないと読めないため、最初の読み込みを待ってから更新を確認する
  if (app.isPackaged) {
    mainWindow.webContents.once('did-finish-load', checkForUpdates);
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  // Electron終了時にバックエンドプロセスをキルする
  if (serverProcess) {
    serverProcess.kill();
  }
});
