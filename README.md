## Disclaimer: This project is powered by LLMs. Use at your own risk.
## このプロジェクトはLLMを用いて作成されています。コードの確認はしていますがご使用は自己責任でお願いいたします。

# [Download the latest version from here](https://github.com/MICHICOM/SuguAnki/releases/)
# [インストールはこちらから](https://github.com/MICHICOM/SuguAnki/releases/)

---

# 🇺🇸 English

##  SuguAnki
A tool that automatically generates English or multilingual vocabulary card information using the Gemini API and registers it directly to Anki.

### 🚀 Installation
You can download the latest version for your platform from the **Releases** page:

**For Windows:**
- `SuguAnki-Setup-X.X.X.exe` : Installer (Recommended)
- `SuguAnki-X.X.X-win.zip` : Portable version (No installation required)

**For Android:**
- `SuguAnki-X.X.X.apk` : Install directly on your Android device

---

### ⚙️ Quick Start (Windows)
1. **Prerequisite (AnkiConnect Setup):** 
   - Open **Anki** on your PC.
   - Go to **Tools -> Add-ons** from the top menu.
   - Click **Get Add-ons...**, type the code `2055492159`, and click OK.
   - **Restart Anki** to activate the add-on. *(Note: You must keep Anki running in the background whenever you use SuguAnki!)*
2. Launch SuguAnki and click the **Settings (⚙️)** in the header to register your Gemini API Key.
3. Check that the status shows **Anki: Connected** and **Gemini: Configured**.
4. Select your languages, type a word, and click "Generate card info with AI".
5. Click "Add this card to Anki" to save the beautiful card directly to your deck!

### 📷 Scanning Pages
Create cards from a photo of a vocabulary book, textbook, or handout.
1. Set the language you are learning, then click **Scan a Page** and choose a photo (you can also paste or drop images, and pick several pages at once). On Android, tap **Take Photo** or **Choose Image**.
2. Check the words that were found, correct misread ones, and select the words you want. Words you highlighted or circled on the page can be selected with **Marked only**.
3. Create the cards. Each word is sent to Gemini as its own request, so a problem with one word doesn't affect the others. If you reach the per-minute limit, SuguAnki waits and continues by itself. The meanings and example sentences on the page are used for the cards.
4. Press **Review** to check or edit a card, or add all finished cards to Anki at once.

*Images are sent to the Gemini API for reading. SuguAnki does not store them. HEIC photos can't be opened on Windows; use JPEG, PNG or WebP.*

### 🔁 Words Already in Anki
While connected to Anki, SuguAnki looks for cards it made earlier before asking the AI, so you don't spend your quota on words you already have.
- **Typing a word:** you are asked whether to create another card.
- **Scanning a page:** those words are labeled **In Anki** and deselected. Select them again if you still want a new card.

### 📱 Android Specific Setup (AnkiDroid Integration)
The Android app communicates directly with **AnkiDroid** installed on your device. No PC is required!
1. Install **AnkiDroid** on your device from the Google Play Store.
2. Open AnkiDroid, go to **Settings -> Advanced**, and enable **"AnkiDroid API"** (Enable third-party app integration).
3. Open the SuguAnki app and grant the requested database access permissions. Your generated cards will be saved directly to your AnkiDroid!

---

### 🛠️ Development (Running from Source)
1. Install [Node.js](https://nodejs.org/).
2. Run `npm install` in the root folder.
3. Run `npm run start:windows` to launch the desktop application.
   *(You can also run `npm run dev` if you only want to start the local backend server).*

---
---

# 🇯🇵 日本語

##  SuguAnki
Gemini APIを使用して英単語や多言語の語彙カード情報を自動生成し、Ankiへ直接登録するツールです。

### 🚀 インストール方法
**Releases（リリース）** ページから、お使いの端末に合わせた最新のファイルをダウンロードしてください。

**Windowsをお使いの方:**
- `SuguAnki-Setup-X.X.X.exe` : インストーラー版 (推奨)
- `SuguAnki-X.X.X-win.zip` : ポータブル版 (解凍するだけで使えます)

**Androidをお使いの方:**
- `SuguAnki-X.X.X.apk` : Android端末に直接インストールできます

---

### ⚙️ 使い方 (Windows版)
1. **事前準備 (AnkiConnectの導入):** 
   - PCで **Anki** を起動します。
   - 上部のメニューから「**ツール -> アドオン**」を開きます。
   - 右側の「**アドオンを取得...**」をクリックし、コード `2055492159` を入力してOKを押します。
   - インストールが完了したら、必ず **Ankiを一度再起動** してください。（※SuguAnkiを使用する際は、常にAnkiを起動したままにしておく必要があります）
2. アプリを起動し、ヘッダーの **設定 (⚙️)** からGemini APIキーを登録します。
3. ヘッダーのステータスが **Anki: 接続中** および **Gemini: 設定済** になったことを確認します。
4. 言語を選択して単語を入力し、「AIでカード情報を生成」をクリックします。
5. 内容を確認して「このカードをAnkiに登録」を押せば、Ankiへの登録完了です！

### 📷 ページのスキャン
単語帳・教科書・プリントの写真からカードを作れます。
1. 学ぶ言語を選んでから「**ページをスキャン**」を押し、写真を選びます（画像の貼り付け・ドラッグや、複数ページの同時選択もできます）。Android版では「**撮影する**」または「**画像を選ぶ**」を押します。
2. 読み取った単語を確認し、読み間違いがあれば直して、カードにする単語を選びます。マーカーや丸を付けた単語は「**印つきだけ選択**」で選べます。
3. カードを作ります。1語ずつ別々にGeminiへ依頼するので、ある単語で失敗しても、ほかのカードには影響しません。1分あたりの利用上限に達したときは、自動で待ってから続けます。ページに載っている意味と例文がカードに使われます。
4. 「**確認する**」で1枚ずつ確認・編集するか、できたカードをまとめてAnkiに登録します。

*画像は読み取りのためGemini APIに送信されます。SuguAnkiには保存されません。Windows版ではHEIC形式の写真を開けないため、JPEG・PNG・WebPを使ってください。*

### 🔁 登録済みの単語の確認
Ankiに接続していれば、AIを使う前に、SuguAnkiで作ったカードが既にあるかを調べます。同じ単語に利用枠を使わずに済みます。
- **単語を入力したとき:** もう一度カードを作るかどうかを確認します。
- **ページをスキャンしたとき:** 登録済みの単語に「**Ankiにあり**」と表示し、選択から外します。作り直したい場合は、選び直してください。

### 📱 Android版固有の設定 (AnkiDroidとの連携方法)
Androidアプリは、端末にインストールされている **AnkiDroid** アプリと直接連携して動作します（PCは不要です）。
1. お使いのAndroid端末に **AnkiDroid** をインストールします。
2. AnkiDroidを開き、「**設定 -> 高度な設定**」から「**サードパーティアプリからのアクセス (AnkiDroid API を有効にする)**」をオンにします。
3. SuguAnkiを開くとデータベースへのアクセス権限を求められるので「許可」します。これでAIが生成したカード情報が直接AnkiDroidに保存されるようになります！

---

### 🛠️ 開発者向け (ソースコードから起動する場合)
1. [Node.js](https://nodejs.org/) をインストールします。
2. コマンドプロンプト等でルートフォルダを開き、`npm install` を実行します。
3. `npm run start:windows` を実行すると、デスクトップアプリが立ち上がります。

---

### 📜 Credits & Licenses
- **SuguAnki** is created by MICHICOM and released under the [MIT License](LICENSE).
- **Capacitor**: [MIT License](https://github.com/ionic-team/capacitor/blob/main/LICENSE)
- **Google Fonts (Outfit, Plus Jakarta Sans)**: SIL Open Font License
