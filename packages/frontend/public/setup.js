// Setup guide: walks new users through choosing where to save cards and getting a Gemini API key,
// checking each step for real. Used by app.js.
window.SuguAnkiSetup = (() => {
  const DONE_KEY = 'suguanki_setup_done';
  const ALL_STEPS = ['welcome', 'install', 'anki', 'gemini', 'languages'];
  const ANKI_POLL_MS = 3000;
  // A first word to try, in the language being learned
  const EXAMPLE_WORDS = {
    English: 'ephemeral', Japanese: '木漏れ日', German: 'Haus', French: 'maison', Spanish: 'casa', Italian: 'casa',
    Chinese: '朋友', Korean: '친구', Russian: 'дом', Portuguese: 'casa', Dutch: 'huis', Arabic: 'بيت', 'Auto-detect': 'Haus'
  };

  // An iPhone or iPad on which the web version is open in the browser, not from the home screen
  function shouldInstall() {
    const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent)
      || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPads pretend to be Macs
    return isIos && !navigator.standalone;
  }

  function init(app) {
    const { state, t } = app;
    // The web version always uses the wordbook
    const isSkipped = { install: !app.isWebApp || !shouldInstall(), anki: app.isWebApp };
    const STEPS = ALL_STEPS.filter(name => !isSkipped[name]);
    const isAndroidApp = !!app.isAndroidApp; // undefined in a browser
    const $ = id => document.getElementById(id);
    const modal = $('setup-modal');
    const keyInput = $('setup-key-input');
    const keySaveBtn = $('setup-key-save-btn');
    let step = 'welcome';
    let pollTimer = null;
    let checkingKey = false;
    let keyMessage = null; // { type, text } about the key that was just entered

    const isOpen = () => !modal.classList.contains('hide');
    const isFirstRun = () => !localStorage.getItem(DONE_KEY);
    const markDone = () => localStorage.setItem(DONE_KEY, '1');

    // The selects in the header hold the values; the guide shows copies of them
    const mirrors = [
      [$('setup-app-lang-select'), $('app-lang-select')],
      [$('setup-destination-select'), $('destination-select')],
      [$('setup-source-lang-select'), $('source-lang-select')],
      [$('setup-target-lang-select'), $('target-lang-select')],
      [$('setup-deck-select'), $('deck-select')]
    ];
    mirrors.forEach(([copy, original]) => copy.addEventListener('change', () => {
      original.value = copy.value;
      original.dispatchEvent(new Event('change'));
    }));

    $('setup-destination-select').addEventListener('change', () => poll()); // Anki may have to be waited for again

    function setStatus(id, type, text) {
      $(id).className = `setup-status ${type}`;
      $(id).textContent = text;
    }

    function render() {
      if (!isOpen()) return;
      const index = STEPS.indexOf(step);
      ALL_STEPS.forEach(name => $(`setup-step-${name}`).classList.toggle('hide', name !== step));
      $('setup-progress').textContent = t('setup_progress', { i: index + 1, n: STEPS.length });
      modal.querySelectorAll('.setup-only-android').forEach(el => el.classList.toggle('hide', !isAndroidApp || app.usesWordbook()));
      modal.querySelectorAll('.setup-only-desktop').forEach(el => el.classList.toggle('hide', isAndroidApp || app.usesWordbook()));
      $('setup-need-anki').classList.toggle('hide', !STEPS.includes('anki'));
      $('setup-need-install').classList.toggle('hide', !STEPS.includes('install'));
      modal.querySelectorAll('[data-setup-image]').forEach(img => {
        const src = `setup/${state.appLang}-${img.dataset.setupImage}.png`;
        if (img.getAttribute('src') !== src) img.src = src;
      });
      mirrors.forEach(([copy, original]) => {
        copy.innerHTML = original.innerHTML;
        copy.value = original.value;
        copy.disabled = original.disabled;
      });

      if (state.ankiConnected) setStatus('setup-anki-status', 'ok', t('setup_anki_ok'));
      else setStatus('setup-anki-status', 'waiting', getAnkiHint());

      if (checkingKey) setStatus('setup-gemini-status', 'waiting', t('setup_key_checking'));
      else if (keyMessage) setStatus('setup-gemini-status', keyMessage.type, keyMessage.text);
      else if (state.geminiConfigured) setStatus('setup-gemini-status', 'ok', t('setup_key_exists'));
      else setStatus('setup-gemini-status', 'waiting', t('setup_key_waiting'));
      keySaveBtn.disabled = checkingKey;

      setStatus('setup-summary-anki', state.ankiConnected ? 'ok' : 'error', t(state.ankiConnected ? 'setup_anki_ok' : 'setup_summary_anki_missing'));
      setStatus('setup-summary-gemini', state.geminiConfigured ? 'ok' : 'error', t(state.geminiConfigured ? 'setup_key_exists' : 'setup_summary_gemini_missing'));

      const isReady = { welcome: true, install: false, anki: state.ankiConnected, gemini: state.geminiConfigured, languages: true }[step];
      const nextBtn = $('setup-next-btn');
      nextBtn.className = `btn ${isReady ? 'btn-primary' : 'btn-secondary'}`;
      if (step === 'welcome') nextBtn.textContent = t('setup_start');
      else if (step === 'languages') nextBtn.textContent = t(state.geminiConfigured ? 'setup_finish' : 'setup_close');
      else if (step === 'install') nextBtn.textContent = t('setup_install_skip');
      else nextBtn.textContent = t(isReady ? 'setup_next' : 'setup_skip');
      $('setup-back-btn').textContent = t(index === 0 ? 'setup_later' : 'setup_back');
    }

    function getAnkiHint() {
      if (app.usesWordbook()) return t('setup_summary_anki_missing');
      if (isAndroidApp) {
        if (state.ankiInstalled === false) return t('setup_ankidroid_missing');
        return t(state.ankiPermission ? 'setup_ankidroid_waiting' : 'setup_ankidroid_permission');
      }
      // Anki answered, but with an error, e.g. because AnkiConnect requires a key
      if (state.ankiError && !/connection failed/i.test(state.ankiError)) return t('toast_anki_error') + state.ankiError;
      return t('setup_anki_waiting');
    }

    // Look for Anki while its step is shown, so the user doesn't have to press anything
    async function poll() {
      clearTimeout(pollTimer);
      if (!isOpen() || step !== 'anki' || state.ankiConnected) return;
      await app.checkSystemStatus({ silent: true });
      render();
      if (!state.ankiConnected) pollTimer = setTimeout(poll, ANKI_POLL_MS);
    }

    function show(newStep) {
      step = newStep;
      render();
      modal.querySelector('.setup-body').scrollTop = 0;
      poll();
    }

    function open(atStep = 'welcome') {
      keyMessage = null;
      keyInput.value = '';
      modal.classList.remove('hide');
      show(atStep);
    }

    function close() {
      markDone();
      modal.classList.add('hide');
      clearTimeout(pollTimer);
    }

    async function checkAndSaveKey() {
      const key = keyInput.value.trim();
      if (checkingKey) return;
      if (!key) {
        keyInput.focus();
        return;
      }
      checkingKey = true;
      render();
      try {
        await app.checkGeminiKey(key);
        await app.saveGeminiKey(key);
        keyInput.value = '';
        keyMessage = { type: 'ok', text: t('setup_key_ok') };
      } catch (error) {
        // 400/401/403: Gemini doesn't accept the key
        const isInvalid = /HTTP 40[013]/.test(error.message);
        keyMessage = { type: 'error', text: isInvalid ? t('setup_key_invalid') : t('setup_key_failed') + error.message };
      } finally {
        checkingKey = false;
        render();
      }
    }

    // --- Events ---
    $('setup-next-btn').addEventListener('click', () => {
      const next = STEPS[STEPS.indexOf(step) + 1];
      if (next) {
        show(next);
        return;
      }
      close();
      if (state.geminiConfigured) app.suggestWord(EXAMPLE_WORDS[app.getSourceLang()]);
    });
    $('setup-back-btn').addEventListener('click', () => {
      const index = STEPS.indexOf(step);
      if (index === 0) close();
      else show(STEPS[index - 1]);
    });
    $('setup-close-btn').addEventListener('click', close);
    $('setup-copy-btn').addEventListener('click', async () => {
      const code = $('setup-addon-code').textContent;
      try {
        await navigator.clipboard.writeText(code);
        app.showToast(t('setup_copied'), 'success');
      } catch (error) {
        // Clipboard not available: select the code so it can be copied by hand
        getSelection().selectAllChildren($('setup-addon-code'));
      }
    });
    $('setup-permission-btn').addEventListener('click', async () => {
      await app.checkSystemStatus({ silent: true }); // a running check would not ask
      await app.checkSystemStatus({ silent: true, askPermission: true });
      render();
    });
    keySaveBtn.addEventListener('click', checkAndSaveKey);
    keyInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkAndSaveKey();
    });
    $('setup-new-deck-btn').addEventListener('click', () => $('new-deck-btn').click());

    // The header badges and the settings lead back to the guide
    const openers = [['anki-status', 'anki'], ['gemini-status', 'gemini'], ['open-setup-btn', 'welcome']];
    openers.forEach(([id, atStep]) => $(id).addEventListener('click', () => {
      $('settings-modal').classList.add('hide');
      open(atStep);
    }));

    return { open, isOpen, isFirstRun, markDone, render };
  }

  return { init };
})();
