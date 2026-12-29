## Disclaimer: This project is powered by LLMs. Use at your own risk.
## このプロジェクトはLLMを用いて作成されています。コードの確認はしていますがご使用は自己責任でお願いいたします。

# [Download the latest version from here](https://github.com/MICHICOM/SuguAnki/releases/)
# [インストールはこちらから](https://github.com/MICHICOM/SuguAnki/releases/)
# [iPhone・iPad / Introduction](https://michicom.github.io/SuguAnki/)

---

# 🇺🇸 English

##  SuguAnki
A tool that automatically generates English or multilingual vocabulary card information using the Gemini API. Register the cards directly to Anki, or study them in SuguAnki itself.

### 🚀 Installation
You can download the latest version for your platform from the **Releases** page:

**For Windows:**
- `SuguAnki-Setup-X.X.X.exe` : Installer (Recommended)
- `SuguAnki-X.X.X-win.zip` : Portable version (No installation required)

**For Android:**
- `SuguAnki-X.X.X.apk` : Install directly on your Android device

**For iPhone and iPad:**
- Open **https://michicom.github.io/SuguAnki/** in Safari, tap the **Share** button, and choose **Add to Home Screen**. Then open SuguAnki from its icon. Updates are installed automatically.

---

### ⚙️ Quick Start
On first start, SuguAnki opens a **Setup Guide** that takes you through choosing where to save cards (Anki or SuguAnki's own wordbook) and getting a Gemini API key, checking each step for you.

![The setup guide: connecting Anki, adding a Gemini API key, choosing languages and a deck](docs/setup-guide-en.png)

You can open it again with **Settings (⚙️) → Open the Setup Guide**, or by clicking the **Anki** or **Gemini** status at the top. When the setup is done:
1. Select your languages, type a word, and click **Generate**.
2. Check the card, then click **Add to Deck** to save it to your deck.

*On Windows, keep Anki running while you use SuguAnki, unless you use the wordbook.*

<details>
<summary>Setting up without the guide</summary>

**Windows (Anki + AnkiConnect)**
1. In [Anki](https://apps.ankiweb.net/), go to **Tools → Add-ons → Get Add-ons...**, enter the code `2055492159`, and click OK.
2. Restart Anki. If Windows Firewall asks, allow access.

**Android (AnkiDroid, no PC required)**
1. Install [AnkiDroid](https://play.google.com/store/apps/details?id=com.ichi2.anki) and open it once.
2. Open SuguAnki and allow access to AnkiDroid.
3. If it doesn't connect, check that **Enable AnkiDroid API** is on in AnkiDroid under **Settings → Advanced**.

**Gemini API key**
1. Create a key in [Google AI Studio](https://aistudio.google.com/api-keys).
2. Enter it in SuguAnki under **Settings (⚙️)**.

</details>

### 📷 Scanning Pages and Pasting Text
Create cards from a photo of a vocabulary book, textbook, handout, or any text such as an article or a novel. You can also paste the text itself.
1. Set the language you are learning, then click **Scan a Page** and choose a photo (you can also paste or drop images, and pick several pages at once). On Android, tap **Take Photo** or **Choose Image**.
   - **To use a text instead of a photo:** click **Paste Text**, paste it, and click **Read Words**. A long text is sent in parts of about 3,000 characters. If reading stops halfway, the part not read yet stays in the dialog, so you can go on from there.
2. The AI prepares the words in three steps. If one fails or you stop it, press **Continue preparing** to go on from there.
   1. **Read:** all words on the page. In a text, there is no fixed limit; only articles, pronouns, numbers, names, and auxiliary verbs are left out.
   2. **Dictionary form:** *gave up* → *give up*, *took it off* → *take off*, with the meaning in the text. Different forms of a word are merged.
   3. **Difficulty:** a level from A1 to C2 (CEFR, estimated by the AI).
3. Select the words you want and correct misread ones. **Difficulty** hides words below a level, **Sort by** changes the order, and **Marked only** selects words you highlighted or circled on the page. Words of a vocabulary list are selected from the start; in a text, only the marked ones are (none in a pasted text).
4. Create the cards, in the order of the list. Each word is sent to Gemini as its own request, so a problem with one word doesn't affect the others. If you reach the per-minute limit, SuguAnki waits and continues by itself. The meanings and sentences on the page are used for the cards.
5. Press **Review** to check or edit a card, or add all finished cards to Anki at once.

If a page isn't read the way you want, set **What to read** to **Word list** or **Text**.

*Images and pasted texts are sent to the Gemini API for reading. SuguAnki does not store the images; of texts, it keeps only the words and their sentences in the list.*

*HEIC photos can't be opened on Windows; use JPEG, PNG or WebP.*

### 📖 Studying in SuguAnki (without Anki)
SuguAnki has its own wordbook, so you can do everything from creating cards to reviewing them without Anki. On Windows and Android, switch between **Anki** and **Wordbook** with the toggle next to the deck. On iPhone and iPad, it is always used.
- **Study:** choose a deck under **Study Today**. The numbers are new cards, cards you are learning, and reviews. After seeing the answer, press **Again** if you forgot the word, or **Good** if you knew it. For finer ratings, choose three buttons (with **Easy**) or four (with **Hard** and **Easy**) in the settings. Keys: `Space` to show the answer, then `Space` for **Good** or a number for the button in that position, `Ctrl+Z` to undo.
- **Scheduling:** [FSRS](https://github.com/open-spaced-repetition/ts-fsrs), the algorithm Anki uses, decides when a card comes up again. You can change the desired retention and the number of new cards per day in the settings.
- **Word List:** search, edit, and delete words.
- **Backup:** the wordbook is stored on your device only and is lost if you delete the app. Save it to a file with **Settings → Wordbook → Backup** from time to time. Restore the file on another device to take your words and progress with you.

*Cards are not transferred between the wordbook and Anki.*

### 🔁 Words Already in Anki
While connected to Anki, SuguAnki looks for cards it made earlier before asking the AI, so you don't spend your quota on words you already have.
- **Typing a word:** you are asked whether to create another card.
- **Scanning a page or pasting a text:** those words are labeled **In Anki** and deselected. Select them again if you still want a new card.

### 🃏 Cards in Anki
Each word is a note with separate fields for the word, meaning, example, and so on. SuguAnki creates one note type per language (e.g. *SuguAnki English*), so you can search, edit, and style the cards in Anki as usual.
- **Change the design later:** choose a **Card Design** in the settings. It also applies to the cards you added before.
- **Reverse cards:** turn on **Also create a reverse card (meaning → word)** in the settings. For a word you already added, enter anything in its *Reverse* field in Anki.

*Cards added with v1.2.0 or earlier keep their old format and design. You can go on studying them as before.*

---

### 🛠️ Development (Running from Source)
1. Install [Node.js](https://nodejs.org/) 22 or later.
2. Run `npm install` in the root folder.
3. Run `npm run start:windows` to launch the desktop application.
   *(You can also run `npm run dev` if you only want to start the local backend server).*

---
---

# 🇯🇵 日本語

##  SuguAnki
Gemini APIを使用して英単語や多言語の語彙カード情報を自動生成するツールです。作ったカードは、Ankiへ直接登録するか、SuguAnkiだけで学習できます。

### 🚀 インストール方法
**Releases（リリース）** ページから、お使いの端末に合わせた最新のファイルをダウンロードしてください。

**Windowsをお使いの方:**
- `SuguAnki-Setup-X.X.X.exe` : インストーラー版 (推奨)
- `SuguAnki-X.X.X-win.zip` : ポータブル版 (解凍するだけで使えます)

**Androidをお使いの方:**
- `SuguAnki-X.X.X.apk` : Android端末に直接インストールできます

**iPhone・iPadをお使いの方:**
- Safariで **https://michicom.github.io/SuguAnki/** を開き、**共有ボタン**から「**ホーム画面に追加**」を選びます。追加したアイコンから開いてください。更新は自動で反映されます。

---

### ⚙️ 使い方
はじめて起動すると、**はじめての設定ガイド**が開きます。カードの保存先（AnkiかSuguAnkiの単語帳）の選択とGemini APIキーの取得を順に案内し、準備ができたかどうかもその場で確認します。

![はじめての設定ガイド: Ankiとの接続、Gemini APIキーの登録、言語とデッキの選択](docs/setup-guide-ja.png)

ガイドは「**設定 (⚙️) → はじめての設定ガイドを開く**」か、画面上部の **Anki**・**Gemini** の表示を押すと、いつでも開けます。準備ができたら、次の手順でカードを作れます。
1. 言語を選んで単語を入力し、「**カードを作る**」を押します。
2. 内容を確認して「**カードを登録する**」を押すと、Ankiに登録されます。

*Windows版でAnkiに登録する場合は、SuguAnkiを使う間はAnkiを起動したままにしてください。*

<details>
<summary>ガイドを使わずに設定する場合</summary>

**Windows版（Anki + AnkiConnect）**
1. [Anki](https://apps.ankiweb.net/)で「**ツール → アドオン → アドオンを入手...**」を開き、コード `2055492159` を入力してOKを押します。
2. Ankiを再起動します。Windowsのファイアウォールの確認が出たら、許可してください。

**Android版（AnkiDroid、PCは不要）**
1. [AnkiDroid](https://play.google.com/store/apps/details?id=com.ichi2.anki)をインストールして、一度開きます。
2. SuguAnkiを開き、AnkiDroidへのアクセスを許可します。
3. つながらないときは、AnkiDroidの「**設定 → 高度な設定**」で「**AnkiDroid API を有効にする**」がオンか確認してください。

**Gemini APIキー**
1. [Google AI Studio](https://aistudio.google.com/api-keys)でキーを作成します。
2. SuguAnkiの「**設定 (⚙️)**」で登録します。

</details>

### 📷 ページのスキャンと文章の貼り付け
単語帳・教科書・プリントのほか、記事や小説などの文章の写真からもカードを作れます。文章をそのまま貼り付けることもできます。
1. 学ぶ言語を選んでから「**ページをスキャン**」を押し、写真を選びます（画像の貼り付け・ドラッグや、複数ページの同時選択もできます）。Android版では「**撮影する**」または「**画像を選ぶ**」を押します。
   - **写真の代わりに文章を使う場合:** 「**文章を貼り付け**」を押し、文章を貼り付けて「**単語を読み取る**」を押します。長い文章は約3000文字ずつに分けて送信します。途中で止まったときは、まだ読み取っていない部分が入力欄に残るので、そこから続けられます。
2. AIが3段階で単語を準備します。途中で失敗したり中断したりしても、「**続きから準備する**」で、その段階から再開できます。
   1. **読み取り:** ページの全単語を取り出します。文章でも語数の上限はありません（冠詞・代名詞・数字・固有名詞・助動詞は除きます）。
   2. **正規化:** `gave up` → `give up`、`took it off` → `take off` のように辞書の形にそろえ、文中での意味を付けます。同じ単語の別の形は1つにまとめます。
   3. **難易度:** A1〜C2のレベルを付けます（CEFR、AIによる目安）。
3. カードにする単語を選び、読み間違いがあれば直します。「**難しさ**」で低いレベルの単語を隠し、「**並べ替え**」で順番を変えられます。マーカーや丸を付けた単語は「**印つきだけ選択**」で選べます。単語リストの単語は最初から選択されていて、文章では印を付けた単語だけが選択されます（貼り付けた文章では、何も選択されていません）。
4. 一覧の順番でカードを作ります。1語ずつ別々にGeminiへ依頼するので、ある単語で失敗しても、ほかのカードには影響しません。1分あたりの利用上限に達したときは、自動で待ってから続けます。ページに載っている意味や文がカードに使われます。
5. 「**確認する**」で1枚ずつ確認・編集するか、できたカードをまとめてAnkiに登録します。

思ったとおりに読み取れないときは、「**読み取る対象**」を「**単語リスト**」か「**文章**」に変えてください。

*画像と貼り付けた文章は、読み取りのためGemini APIに送信されます。画像はSuguAnkiに保存されません。文章は、一覧の単語とその文だけが保存されます。*

*Windows版ではHEIC形式の写真を開けないため、JPEG・PNG・WebPを使ってください。*

### 📖 SuguAnkiだけで学習する（Anki不要）
SuguAnkiには単語帳があり、Ankiがなくても、カードの作成から復習までできます。Windows版とAndroid版では、デッキ選択の隣にあるボタンで「**Anki**」と「**単語帳**」を切り替えます。iPhone・iPadでは、いつもこの単語帳を使います。
- **学習:** 「**今日の学習**」からデッキを選びます。数字は、新しいカード・学習中のカード・復習の枚数です。答えを見たら、忘れていれば「**もう一度**」、わかっていれば「**正解**」を押します。もっと細かく分けたいときは、設定で3段階（「**簡単**」を追加）か4段階（「**難しい**」「**簡単**」を追加）にできます。キーボードでは、`Space`で答えを表示、もう一度`Space`で「正解」、数字で左から何番目かのボタン、`Ctrl+Z`で取り消しです。
- **復習の時期:** Ankiと同じ[FSRS](https://github.com/open-spaced-repetition/ts-fsrs)で決めます。目標の記憶率と、1日に始める新しいカードの枚数は、設定で変えられます。
- **単語一覧:** 単語の検索・編集・削除ができます。
- **バックアップ:** 単語帳はお使いの端末だけに保存され、アプリを削除すると消えます。「**設定 → 単語帳 → バックアップ**」で、ときどきファイルに保存してください。別の端末で読み込むと、単語と学習の記録を引き継げます。

*単語帳とAnkiの間で、カードは移動しません。*

### 🔁 登録済みの単語の確認
Ankiに接続していれば、AIを使う前に、SuguAnkiで作ったカードが既にあるかを調べます。同じ単語に利用枠を使わずに済みます。
- **単語を入力したとき:** もう一度カードを作るかどうかを確認します。
- **ページをスキャンしたときや文章を貼り付けたとき:** 登録済みの単語に「**Ankiにあり**」と表示し、選択から外します。作り直したい場合は、選び直してください。

### 🃏 Ankiのカード
単語・意味・例文などを、Ankiの別々の欄（フィールド）に保存します。言語ごとにノートタイプ（例: `SuguAnki English`）を作るので、Ankiでの検索・編集・デザイン変更も普段どおりにできます。
- **あとからデザインを変える:** 設定の「**カードのデザイン**」を変えると、登録済みのカードにも反映されます。
- **逆向きのカード:** 設定の「**逆向きのカード（意味 → 単語）も作る**」をオンにします。登録済みの単語は、Ankiで `Reverse` の欄に何か文字を入れると、逆向きのカードができます。

*v1.2.0以前に登録したカードは、以前の形式とデザインのまま残ります。これまでどおり学習できます。*

---

### 🛠️ 開発者向け (ソースコードから起動する場合)
1. [Node.js](https://nodejs.org/)（22以降）をインストールします。
2. コマンドプロンプト等でルートフォルダを開き、`npm install` を実行します。
3. `npm run start:windows` を実行すると、デスクトップアプリが立ち上がります。

---

### 📜 Credits & Licenses
- **SuguAnki** is created by MICHICOM and released under the [MIT License](LICENSE).
- **Capacitor**: [MIT License](https://github.com/ionic-team/capacitor/blob/main/LICENSE)
- **ts-fsrs**: [MIT License](https://github.com/open-spaced-repetition/ts-fsrs/blob/main/LICENSE)
- **Corporate Logo ver3** ([LOGOTYPE.JP](https://logotype.jp/corporate-logo-font-dl.html), based on Source Han Sans by Adobe): [SIL Open Font License](packages/frontend/public/fonts/OFL.txt)
- **Google Fonts (Outfit, Plus Jakarta Sans)**: SIL Open Font License
