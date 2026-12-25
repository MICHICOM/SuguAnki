const languageNames = {
  ja: {
    English: "英語 (English)",
    Japanese: "日本語 (Japanese)",
    German: "ドイツ語 (German)",
    French: "フランス語 (French)",
    Spanish: "スペイン語 (Spanish)",
    Italian: "イタリア語 (Italian)",
    Chinese: "中国語 (Chinese)",
    Korean: "韓国語 (Korean)",
    Russian: "ロシア語 (Russian)",
    Portuguese: "ポルトガル語 (Portuguese)",
    Dutch: "オランダ語 (Dutch)",
    Arabic: "アラビア語 (Arabic)",
    "Auto-detect": "自動検出 (Auto)"
  },
  en: {
    English: "English",
    Japanese: "Japanese",
    German: "German",
    French: "French",
    Spanish: "Spanish",
    Italian: "Italian",
    Chinese: "Chinese",
    Korean: "Korean",
    Russian: "Russian",
    Portuguese: "Portuguese",
    Dutch: "Dutch",
    Arabic: "Arabic",
    "Auto-detect": "Auto Detect"
  }
};

const translations = {
  ja: {
    app_lang_label: "システム言語",
    model_label: "AIモデル",
    get_api_key: "APIキーの取得はこちらから (Get API Key)",
    model_35_lite: "Gemini 3.5 Flash-Lite (推奨・1日500回)",
    model_38_flash: "Gemini 3.8 Flash (最新・高精度・1日20回)",
    settings: "デッキ設定",
    settings_title: "アプリ設定",
    licenses_btn: "クレジットとライセンス",
    licenses_title: "クレジットとライセンス",
    save: "保存",
    api_key_tip: "キーはローカル環境の <code>.env</code> ファイルに安全に保存されます。",
    deck_label: "登録先デッキ (Deck)",
    no_decks: "デッキがありません (No decks)",
    loading: "ロード中...",
    input_label: "単語入力",
    learn_label: "学ぶ言語",
    explain_label: "説明の言語",
    word_label: "単語を入力",
    word_placeholder: "例: ephemeral, Haus, éphémère",
    generate_btn: "カードを作る",
    generating: "生成中...",
    recent_title: "最近追加した単語",
    recent_empty: "このセッションで追加されたカードはありません",
    preview_title: "生成プレビュー",
    preview_placeholder: "単語を入力して生成すると、ここにAnkiカードのプレビューが表示されます。",
    tab_front: "表面 (Front)",
    tab_back: "裏面 (Back)",
    tab_details: "詳細データ",
    tab_general: "一般",
    tab_env: "環境設定",
    tab_ext: "拡張機能",
    preview_front_tag: "Anki 表面プレビュー",
    preview_back_tag: "Anki 裏面プレビュー",
    field_base: "原型 (Base Form)",
    field_article: "冠詞 (Article)",
    field_gender: "性別 (Gender)",
    gender_none: "なし (None)",
    gender_masc: "男性 (Masculine)",
    gender_fem: "女性 (Feminine)",
    gender_neuter: "中性 (Neuter)",
    field_meaning: "意味 (Meaning)",
    field_core: "コアイメージ (Core Image)",
    field_etymology: "語源 (Etymology)",
    field_example_org: "例文 [学習言語] (Example Original)",
    field_example_tr: "例文 [説明言語] (Example Translation)",
    edit_tip: "💡 登録前にデータを微調整できます。調整した内容は「裏面プレビュー」に即時反映されます。",
    register_btn: "カードを登録する",
    new_deck_title: "新しいデッキの作成",
    new_deck_desc: "作成するデッキ名を入力してください（ネストする階層は \"English::Vocab\" のようにコロン2つで区切って指定できます）。",
    cancel: "キャンセル",
    create: "作成",
    status_connected: "接続中",
    status_disconnected: "未接続",
    status_configured: "設定済",
    status_missing: "未設定",
    status_connected_desc: "AnkiConnectと接続されています",
    status_disconnected_desc: "AnkiConnectが見つかりません。Ankiが起動しており、アドオンがインストールされていることを確認してください。",
    toast_api_key_required: "APIキーを入力してください。",
    toast_api_key_saved: "APIキーを保存しました。",
    toast_server_error: "サーバーとの通信に失敗しました。",
    toast_anki_disconnected: "Ankiに接続されていません。",
    toast_enter_deck_name: "デッキ名を入力してください。",
    toast_deck_created: "デッキ \"{name}\" を作成しました。",
    toast_gemini_key_required: "Gemini APIキーを設定してください。",
    toast_gen_complete: "カードの生成が完了しました！",
    toast_select_deck: "登録先デッキを選択してください。",
    toast_add_success: "Ankiデッキ \"{name}\" に登録しました！",
    toast_add_error: "登録エラー: ",
    toast_anki_error: "Anki接続エラー: ",
    toast_quota_exceeded: "Gemini APIの利用上限に達しました。時間をおくか、設定で別のモデルに切り替えてください。",
    update_available: "新しいアップデート（{latest}）が利用可能です。\nダウンロードしてインストールしますか？\n(現在のバージョン: {current})",
    update_downloading: "アップデートのダウンロードを開始します...",
    update_ready: "ダウンロード完了。インストールを開始します...",
    update_plugin_error: "必要なプラグインがロードされていません",
    update_error: "アップデートの確認・処理中にエラーが発生しました: ",
    field_pos: "品詞 (Part of Speech)",
    field_pronunciation: "発音記号 (Pronunciation)",
    generate_custom_fields: "カスタムフィールドを生成する (消費トークン↑)",
    custom_fields_setting_title: "カスタムフィールド",
    custom_fields_setting_desc: "ここで設定した項目をAIが抽出します",
    save_cf_btn: "フィールド設定を保存",
    app_theme_label: "アプリテーマ",
    card_theme_label: "カード出力用CSS",
    allow_prerelease: "プレリリース版のアップデートも許可する",
    add_cf_btn: "追加",
    api_key_tip_android: "キーはこの端末のアプリ内に保存されます。",
    new_deck_btn_title: "新しいデッキを作成",
    new_deck_placeholder: "例: English::LLM_Vocab",
    pos_placeholder: "例: Noun, Verb",
    article_placeholder: "例: das, la, el",
    cf_placeholder: "例: Past Tense",
    toast_cf_saved: "カスタムフィールド設定を保存しました",
    toast_no_cards_generated: "Ankiにデータは送信されましたが、カードが生成されませんでした。Ankiのノートタイプ(基本など)のフィールド設定を確認してください。",
    scan_btn: "ページをスキャン",
    scan_camera_btn: "撮影する",
    scan_pick_btn: "画像を選ぶ",
    scan_kind: "読み取る対象",
    scan_kind_auto: "自動",
    scan_kind_list: "単語リスト",
    scan_kind_text: "文章",
    scan_level: "難しさ",
    scan_sort: "並べ替え",
    scan_sort_page: "ページ順",
    scan_sort_hard: "難しい順",
    scan_sort_easy: "やさしい順",
    scan_sort_word: "ABC順",
    scan_normalizing: "2/3 辞書の形にそろえています... ({i}/{n}語)",
    scan_labeling: "3/3 難しさを調べています... ({i}/{n}語)",
    scan_pending: "準備中",
    scan_resume: "続きから準備する（残り{n}語）",
    scan_level_title: "難しさの目安（CEFR）。選んだレベル以上の単語と、選択中の単語を表示します。",
    scan_level_all: "すべて",
    scan_tip: "単語帳や文章の写真から単語を読み取ります。画像の貼り付けやドラッグもできます（画像はGemini APIに送信されます）。",
    scan_tip_android: "単語帳や文章の写真から単語を読み取ります（画像はGemini APIに送信されます）。",
    scan_title: "スキャンした単語",
    scan_clear: "リストを消す",
    scan_clear_confirm: "未登録のカードが{n}枚あります。リストを消しますか？",
    scan_select_all: "すべて選択",
    scan_select_marked: "印つきだけ選択",
    scan_generate: "選んだ{n}語のカードを作る（AI {n}回）",
    scan_register: "できた{n}枚をまとめて登録",
    scan_stop: "中断",
    scan_stopping: "中断しています...",
    scan_reading: "1/3 単語を読み取っています... ({i}/{n}ページ)",
    scan_generating: "カードを作成中... ({i}/{n})",
    setup_open: "はじめての設定ガイドを開く",
    setup_title: "はじめての設定ガイド",
    setup_progress: "{i} / {n}",
    setup_start: "はじめる",
    setup_next: "次へ",
    setup_skip: "あとで設定する",
    setup_back: "戻る",
    setup_later: "あとで",
    setup_close: "閉じる",
    setup_finish: "最初のカードを作る",
    setup_copy: "コピー",
    setup_copied: "コードをコピーしました。",
    setup_trouble: "うまくいかないとき",
    setup_welcome_title: "2つの準備をしましょう",
    setup_welcome_desc: "このガイドの順に進めれば、カードを作れるようになります。準備ができたかどうかは、その場で確認します。",
    setup_need_anki: "Ankiとつなぐ",
    setup_need_anki_desc: "作ったカードを保存して、復習するアプリです。",
    setup_need_gemini: "Gemini APIキーを登録する",
    setup_need_gemini_desc: "AIでカードの内容を作るための、あなた専用の鍵です。Googleアカウントで取得します。",
    setup_anki_title: "Ankiとつなぐ",
    setup_anki_1: "Ankiをインストールして、起動します。インストール済みなら、起動するだけで大丈夫です。",
    setup_anki_1_link: "Ankiのサイトを開く",
    setup_anki_2: "Ankiの上のメニューから「ツール」→「アドオン」を開きます。",
    setup_anki_3: "「アドオンを入手...」を押します。",
    setup_anki_4: "次のコードを貼り付けて「OK」を押します。Ankiを外部のアプリとつなぐ「AnkiConnect」が入ります。",
    setup_anki_5: "Ankiをいったん終了して、もう一度起動します。Windowsのファイアウォールの確認が出たら、許可してください。",
    setup_anki_ok: "Ankiとつながりました",
    setup_anki_waiting: "Ankiを待っています。つながると自動で表示が変わります。Ankiが開いているのに変わらないときは、アドオンを入れたあとに再起動したか確認してください。",
    setup_ankidroid_1: "AnkiDroidをインストールします。インストール済みなら、次へ進んでください。",
    setup_ankidroid_1_link: "Google Playで開く",
    setup_ankidroid_2: "AnkiDroidを一度開き、デッキの一覧が出るところまで進めてから、SuguAnkiに戻ります。",
    setup_ankidroid_3: "SuguAnkiがAnkiDroidにカードを追加できるように許可します。",
    setup_ankidroid_3_btn: "アクセスを許可する",
    setup_ankidroid_trouble: "許可の画面が出ないときは、Androidの設定でSuguAnkiのアプリ情報を開き、「権限」から許可してください。許可してもつながらないときは、AnkiDroidの「設定」→「高度な設定」で「AnkiDroid API を有効にする」がオンか確認してください。",
    setup_ankidroid_missing: "AnkiDroidがまだインストールされていません。",
    setup_ankidroid_permission: "まだ許可されていません。「アクセスを許可する」を押してください。",
    setup_ankidroid_waiting: "許可されましたが、まだつながりません。AnkiDroidを一度開いてから戻ってください。",
    setup_gemini_title: "Gemini APIキーを登録する",
    setup_gemini_1: "Google AI Studioを開いて、Googleアカウントでログインします。はじめてのときは、利用規約の確認が出ます。",
    setup_gemini_1_link: "Google AI Studioを開く",
    setup_gemini_2: "「APIキーを作成」（Create API key）を押し、できたキーをコピーします。プロジェクトを聞かれたら、新しく作るか、表示されたものを選びます。",
    setup_gemini_3: "コピーしたキーを貼り付けます。使えるキーかどうかを確認してから保存します。",
    setup_key_save: "確認して保存",
    setup_key_waiting: "キーはまだ登録されていません。",
    setup_key_checking: "キーを確認しています...",
    setup_key_ok: "使えるキーです。保存しました",
    setup_key_exists: "Gemini APIキーは登録済みです",
    setup_key_invalid: "このキーは使えませんでした。全体をコピーできているか確認して、もう一度貼り付けてください。",
    setup_key_failed: "確認できませんでした。インターネット接続を確認して、もう一度お試しください。",
    setup_gemini_note: "キーはパスワードと同じように扱い、ほかの人に見せないでください。Gemini APIの利用規約では、利用できるのは18歳以上とされています。無料枠では、送った内容がGoogleのサービス改善に使われることがあります。",
    setup_languages_title: "言語と登録先を選ぶ",
    setup_source_lang: "学ぶ言語",
    setup_target_lang: "説明に使う言語",
    setup_deck: "カードを入れるデッキ",
    setup_new_deck: "新しく作る",
    setup_languages_note: "どれも、あとから画面の上で変えられます。",
    setup_summary_anki_missing: "Ankiがまだつながっていません。カードは作れますが、登録にはAnkiが必要です。",
    setup_summary_gemini_missing: "Gemini APIキーがまだ登録されていません。カードを作るには登録が必要です。",
    scan_waiting: "1分あたりの利用上限に達したため、{waiting}秒後に再開します ({i}/{n})",
    scan_registering: "Ankiに登録中... ({i}/{n})",
    scan_marked: "印つき",
    scan_status_generating: "作成中",
    scan_status_done: "確認する",
    scan_status_error: "失敗",
    scan_status_added: "登録済み",
    scan_status_duplicate: "重複",
    scan_checking: "Ankiに登録済みか確認中...",
    scan_in_anki: "Ankiにあり",
    toast_scan_skipped: "{n}語はAnkiに登録済みのため、選択から外しました。",
    confirm_generate_registered: "「{word}」はAnkiに登録済みです。\n意味: {meaning}\n\nもう一度カードを作りますか？",
    confirm_add_duplicate: "「{word}」のカードはAnkiに登録済みです。もう1枚登録しますか？",
    toast_scan_found: "{n}語の準備ができました。カードにする単語を選んでください。",
    toast_scan_no_new: "新しい単語は見つかりませんでした。",
    toast_scan_unreadable: "この画像は開けませんでした。JPEG・PNG・WebPの画像を使ってください。",
    toast_scan_generated: "{n}枚のカードができました。内容を確認して登録してください。",
    toast_scan_failed: "{n}語のカードを作れませんでした。もう一度「カードを作る」を押すと、失敗した分だけやり直せます。",
    toast_scan_registered: "{n}枚を \"{name}\" に登録しました！",
    toast_scan_duplicates: "（重複 {n}枚は登録していません）",
    android_plugin_missing: "ネイティブプラグイン AnkiDroid が検出されませんでした。",
    android_permission_denied: "AnkiDroidへのデータベースアクセス権限がありません。設定から許可してください。"
  },
  en: {
    app_lang_label: "System Language",
    model_label: "AI Model",
    get_api_key: "Get API Key Here",
    model_35_lite: "Gemini 3.5 Flash-Lite (Recommended, 500/day)",
    model_38_flash: "Gemini 3.8 Flash (Latest, higher quality, 20/day)",
    settings: "Deck Settings",
    settings_title: "App Settings",
    licenses_btn: "Credits & Licenses",
    licenses_title: "Credits & Licenses",
    save: "Save",
    api_key_tip: "The key is securely saved in your local <code>.env</code> file.",
    deck_label: "Target Deck",
    no_decks: "No decks found",
    loading: "Loading...",
    input_label: "Word Input",
    learn_label: "Language to Learn",
    explain_label: "Explanation Language",
    word_label: "Enter Word",
    word_placeholder: "e.g., ephemeral, Haus, éphémère",
    generate_btn: "Generate",
    generating: "Generating...",
    recent_title: "Recently Added",
    recent_empty: "No cards added in this session",
    preview_title: "Generation Preview",
    preview_placeholder: "Generate a card to see the preview here.",
    tab_front: "Front",
    tab_back: "Back",
    tab_details: "Detail Data",
    tab_general: "General",
    tab_env: "Preferences",
    tab_ext: "Extensions",
    preview_front_tag: "Anki Front Preview",
    preview_back_tag: "Anki Back Preview",
    field_base: "Base Form",
    field_article: "Article",
    field_gender: "Gender",
    gender_none: "None",
    gender_masc: "Masculine",
    gender_fem: "Feminine",
    gender_neuter: "Neuter",
    field_meaning: "Meaning",
    field_core: "Core Image",
    field_etymology: "Etymology",
    field_example_org: "Example (Original)",
    field_example_tr: "Example (Translation)",
    edit_tip: "💡 You can fine-tune the data before adding. Changes reflect instantly on the Back preview.",
    register_btn: "Add to Deck",
    new_deck_title: "Create New Deck",
    new_deck_desc: "Enter a name for the new deck (you can nest decks using double colons like \"English::Vocab\").",
    cancel: "Cancel",
    create: "Create",
    status_connected: "Connected",
    status_disconnected: "Disconnected",
    status_configured: "Configured",
    status_missing: "Not Set",
    status_connected_desc: "Connected to AnkiConnect",
    status_disconnected_desc: "AnkiConnect not found. Make sure Anki is running and the addon is installed.",
    toast_api_key_required: "Please enter an API Key.",
    toast_api_key_saved: "API Key saved successfully.",
    toast_server_error: "Failed to communicate with the server.",
    toast_anki_disconnected: "Not connected to Anki.",
    toast_enter_deck_name: "Please enter a deck name.",
    toast_deck_created: "Deck \"{name}\" created successfully.",
    toast_gemini_key_required: "Please configure your Gemini API Key first.",
    toast_gen_complete: "Card generation complete!",
    toast_select_deck: "Please select a target deck.",
    toast_add_success: "Registered to Anki deck \"{name}\"!",
    toast_add_error: "Registration error: ",
    toast_anki_error: "Anki connection error: ",
    toast_quota_exceeded: "Gemini API quota exceeded. Please wait or switch to another model in Settings.",
    update_available: "A new update ({latest}) is available.\nWould you like to download and install it?\n(Current version: {current})",
    update_downloading: "Downloading update...",
    update_ready: "Download complete. Starting installation...",
    update_plugin_error: "Required plugins are not loaded.",
    update_error: "An error occurred during the update process: ",
    field_pos: "Part of Speech",
    field_pronunciation: "Pronunciation",
    generate_custom_fields: "Generate Custom Fields (Token↑)",
    custom_fields_setting_title: "Custom Fields",
    custom_fields_setting_desc: "The AI will extract these items",
    save_cf_btn: "Save Custom Fields",
    app_theme_label: "App Theme",
    card_theme_label: "Card Theme CSS",
    allow_prerelease: "Allow prerelease updates",
    add_cf_btn: "Add",
    api_key_tip_android: "The key is stored inside the app on this device.",
    new_deck_btn_title: "Create a new deck",
    new_deck_placeholder: "e.g., English::LLM_Vocab",
    pos_placeholder: "e.g., Noun, Verb",
    article_placeholder: "e.g., das, la, el",
    cf_placeholder: "e.g., Past Tense",
    toast_cf_saved: "Custom field settings saved.",
    toast_no_cards_generated: "The note was sent to Anki, but no card was generated. Please check the fields of your Anki note type (e.g. Basic).",
    scan_btn: "Scan a Page",
    scan_camera_btn: "Take Photo",
    scan_pick_btn: "Choose Image",
    scan_kind: "What to read",
    scan_kind_auto: "Automatic",
    scan_kind_list: "Word list",
    scan_kind_text: "Text",
    scan_level: "Difficulty",
    scan_sort: "Sort by",
    scan_sort_page: "Page order",
    scan_sort_hard: "Hardest first",
    scan_sort_easy: "Easiest first",
    scan_sort_word: "A to Z",
    scan_normalizing: "2/3 Finding dictionary forms... ({i}/{n} words)",
    scan_labeling: "3/3 Rating difficulty... ({i}/{n} words)",
    scan_pending: "Preparing",
    scan_resume: "Continue preparing ({n} word(s) left)",
    scan_level_title: "Estimated difficulty (CEFR). Shows the words at this level and above, and the selected ones.",
    scan_level_all: "All",
    scan_tip: "Reads words from a photo of a vocabulary book or a text. You can also paste or drop an image (images are sent to the Gemini API).",
    scan_tip_android: "Reads words from a photo of a vocabulary book or a text (images are sent to the Gemini API).",
    scan_title: "Scanned Words",
    scan_clear: "Clear List",
    scan_clear_confirm: "{n} card(s) have not been added to Anki yet. Clear the list?",
    scan_select_all: "Select all",
    scan_select_marked: "Marked only",
    scan_generate: "Create cards for {n} word(s) (AI: {n} request(s))",
    scan_register: "Add {n} finished card(s) to Anki",
    scan_stop: "Stop",
    scan_stopping: "Stopping...",
    scan_reading: "1/3 Reading words... (page {i}/{n})",
    scan_generating: "Creating cards... ({i}/{n})",
    setup_open: "Open the Setup Guide",
    setup_title: "Setup Guide",
    setup_progress: "{i} / {n}",
    setup_start: "Start",
    setup_next: "Next",
    setup_skip: "Set up later",
    setup_back: "Back",
    setup_later: "Later",
    setup_close: "Close",
    setup_finish: "Create your first card",
    setup_copy: "Copy",
    setup_copied: "Code copied.",
    setup_trouble: "If it doesn't work",
    setup_welcome_title: "Two things to set up",
    setup_welcome_desc: "Follow this guide and you'll be ready to create cards. Each step is checked as you go.",
    setup_need_anki: "Connect Anki",
    setup_need_anki_desc: "The app that stores your cards and lets you review them.",
    setup_need_gemini: "Add a Gemini API key",
    setup_need_gemini_desc: "Your personal key for creating card content with AI. You get it with a Google account.",
    setup_anki_title: "Connect Anki",
    setup_anki_1: "Install Anki and start it. If you already have it, just start it.",
    setup_anki_1_link: "Open the Anki website",
    setup_anki_2: "In Anki's menu bar, open Tools → Add-ons.",
    setup_anki_3: "Click \"Get Add-ons...\".",
    setup_anki_4: "Paste this code and click OK. It installs AnkiConnect, which lets other apps talk to Anki.",
    setup_anki_5: "Quit Anki and start it again. If Windows Firewall asks, allow access.",
    setup_anki_ok: "Connected to Anki",
    setup_anki_waiting: "Waiting for Anki. This changes by itself once connected. If Anki is open and nothing happens, make sure you restarted it after installing the add-on.",
    setup_ankidroid_1: "Install AnkiDroid. If you already have it, go on to the next step.",
    setup_ankidroid_1_link: "Open in Google Play",
    setup_ankidroid_2: "Open AnkiDroid once, continue until you see the deck list, then come back to SuguAnki.",
    setup_ankidroid_3: "Allow SuguAnki to add cards to AnkiDroid.",
    setup_ankidroid_3_btn: "Allow access",
    setup_ankidroid_trouble: "If no permission dialog appears, open SuguAnki's app info in the Android settings and allow access under Permissions. If it still doesn't connect, check that \"Enable AnkiDroid API\" is on in AnkiDroid under Settings → Advanced.",
    setup_ankidroid_missing: "AnkiDroid is not installed yet.",
    setup_ankidroid_permission: "Access is not allowed yet. Tap \"Allow access\".",
    setup_ankidroid_waiting: "Access is allowed, but there is no connection yet. Open AnkiDroid once, then come back.",
    setup_gemini_title: "Add a Gemini API key",
    setup_gemini_1: "Open Google AI Studio and sign in with your Google account. The first time, you are asked to review the terms.",
    setup_gemini_1_link: "Open Google AI Studio",
    setup_gemini_2: "Click \"Create API key\" and copy the key. If you are asked for a project, create a new one or pick the one shown.",
    setup_gemini_3: "Paste the key here. It is saved after checking that it works.",
    setup_key_save: "Check and save",
    setup_key_waiting: "No key has been added yet.",
    setup_key_checking: "Checking the key...",
    setup_key_ok: "The key works and has been saved",
    setup_key_exists: "Gemini API key added",
    setup_key_invalid: "This key was not accepted. Make sure you copied all of it, then paste it again.",
    setup_key_failed: "The key could not be checked. Check your internet connection and try again. ",
    setup_gemini_note: "Treat the key like a password and don't show it to others. The Gemini API terms require users to be 18 or older. On the free tier, Google may use what you send to improve its services.",
    setup_languages_title: "Choose languages and a deck",
    setup_source_lang: "Language you are learning",
    setup_target_lang: "Language for explanations",
    setup_deck: "Deck for new cards",
    setup_new_deck: "New deck",
    setup_languages_note: "You can change all of these later at the top of the screen.",
    setup_summary_anki_missing: "Anki is not connected yet. You can create cards, but need Anki to save them.",
    setup_summary_gemini_missing: "No Gemini API key yet. You need one to create cards.",
    scan_waiting: "Per-minute limit reached. Resuming in {waiting}s ({i}/{n})",
    scan_registering: "Adding to Anki... ({i}/{n})",
    scan_marked: "Marked",
    scan_status_generating: "Creating",
    scan_status_done: "Review",
    scan_status_error: "Failed",
    scan_status_added: "Added",
    scan_status_duplicate: "Duplicate",
    scan_checking: "Checking which words are already in Anki...",
    scan_in_anki: "In Anki",
    toast_scan_skipped: "{n} word(s) are already in Anki and were deselected.",
    confirm_generate_registered: "\"{word}\" is already in Anki.\nMeaning: {meaning}\n\nCreate another card?",
    confirm_add_duplicate: "A card for \"{word}\" is already in Anki. Add another one?",
    toast_scan_found: "{n} word(s) are ready. Select the ones to turn into cards.",
    toast_scan_no_new: "No new words were found.",
    toast_scan_unreadable: "This image could not be opened. Please use a JPEG, PNG or WebP image.",
    toast_scan_generated: "{n} card(s) are ready. Review them and add them to Anki.",
    toast_scan_failed: "{n} card(s) could not be created. Press the create button again to retry only those.",
    toast_scan_registered: "Added {n} card(s) to \"{name}\"!",
    toast_scan_duplicates: " ({n} duplicate(s) skipped)",
    android_plugin_missing: "The native AnkiDroid plugin was not found.",
    android_permission_denied: "No permission to access the AnkiDroid database. Please allow it in the system settings."
  }
};

// --- Hardcoded Anki Card Subtitles per Target Language ---
const cardSubtitles = {
  Japanese: { meaning: "意味", coreImage: "コアイメージ", etymology: "語源", example: "例文", inflectionTable: "活用・変化表" },
  English: { meaning: "Meaning", coreImage: "Core Image", etymology: "Etymology", example: "Example", inflectionTable: "Inflection Table" },
  German: { meaning: "Bedeutung", coreImage: "Kernbild", etymology: "Etymologie", example: "Beispiel", inflectionTable: "Deklination / Konjugation" },
  French: { meaning: "Signification", coreImage: "Image centrale", etymology: "Étymologie", example: "Exemple", inflectionTable: "Conjugaison / Déclinaison" },
  Spanish: { meaning: "Significado", coreImage: "Imagen central", etymology: "Etimología", example: "Ejemplo", inflectionTable: "Conjugación / Declinación" },
  Italian: { meaning: "Significato", coreImage: "Immagine centrale", etymology: "Etimologia", example: "Esempio", inflectionTable: "Coniugazione / Declinazione" },
  Chinese: { meaning: "含义", coreImage: "核心意象", etymology: "词源", example: "例句", inflectionTable: "词形变化" },
  Korean: { meaning: "의미", coreImage: "핵심 이미지", etymology: "어원", example: "예문", inflectionTable: "활용표" },
  Russian: { meaning: "Значение", coreImage: "Ключевой образ", etymology: "Этимология", example: "Пример", inflectionTable: "Склонение / Спряжение" },
  Portuguese: { meaning: "Significado", coreImage: "Imagem central", etymology: "Etimologia", example: "Exemplo", inflectionTable: "Conjugação / Declinação" },
  Dutch: { meaning: "Betekenis", coreImage: "Kernbeeld", etymology: "Etymologie", example: "Voorbeeld", inflectionTable: "Verbuiging / Vervoeging" },
  Arabic: { meaning: "المعنى", coreImage: "الصورة الأساسية", etymology: "أصل الكلمة", example: "مثال", inflectionTable: "جدول التصريف" }
};

// Carry over settings saved by AnkiLLM (v1.0.2 and earlier used the "anki_llm_" prefix)
// so users moving from AnkiLLM don't have to set everything up again.
function migrateLegacyStorageKeys() {
  const OLD_PREFIX = 'anki_llm_';
  const NEW_PREFIX = 'suguanki_';
  try {
    const oldKeys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(OLD_PREFIX)) oldKeys.push(key);
    }
    oldKeys.forEach(oldKey => {
      const newKey = NEW_PREFIX + oldKey.slice(OLD_PREFIX.length);
      if (localStorage.getItem(newKey) === null) {
        localStorage.setItem(newKey, localStorage.getItem(oldKey));
      }
    });
  } catch (e) {
    console.warn('Failed to migrate legacy settings:', e);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  migrateLegacyStorageKeys();

  // Application State
  const state = {
    ankiConnected: false,
    geminiConfigured: false,
    decks: [],
    currentData: null, // Holds the generated/modified word details
    generating: false,
    registering: false,
    scanUi: null, // Page scan panel (scan.js)
    setupUi: null, // Setup guide (setup.js)
    ankiError: null, // Why Anki is not connected
    ankiInstalled: undefined, // Android: whether AnkiDroid is installed
    ankiPermission: false, // Android: whether access to AnkiDroid is allowed
    recentCards: JSON.parse(localStorage.getItem('suguanki_recent') || '[]'),
    appLang: localStorage.getItem('suguanki_app_lang') || 'ja',
  };

  // Native platform detection
  const isAndroidApp = window.Capacitor && window.Capacitor.isNativePlatform();

  // DOM Elements
  const appLangSelect = document.getElementById('app-lang-select');
  const ankiStatusBadge = document.getElementById('anki-status');
  const geminiStatusBadge = document.getElementById('gemini-status');
  const geminiKeyInput = document.getElementById('gemini-key-input');
  const saveKeyBtn = document.getElementById('save-key-btn');
  const sourceLangSelect = document.getElementById('source-lang-select');
  const targetLangSelect = document.getElementById('target-lang-select');
  const swapLangBtn = document.getElementById('swap-lang-btn');
  const deckSelect = document.getElementById('deck-select');
  const newDeckBtn = document.getElementById('new-deck-btn');
  const modelSelect = document.getElementById('model-select');
  const appThemeSelect = document.getElementById('app-theme-select');
  const cardThemeSelect = document.getElementById('card-theme-select');
  const allowPrereleaseCb = document.getElementById('allow-prerelease-cb');
  
  const vocabForm = document.getElementById('vocab-form');
  const wordInput = document.getElementById('word-input');
  const generateBtn = document.getElementById('generate-btn');
  const generateBtnText = generateBtn.querySelector('.btn-text');
  const generateSpinner = generateBtn.querySelector('.spinner');
  
  const previewPlaceholder = document.getElementById('preview-placeholder');
  const previewContent = document.getElementById('preview-content');
  // Preview tabs only (settings tabs share the .tab-btn class but are handled separately)
  const tabButtons = document.querySelectorAll('.tab-btn:not(.settings-tab-btn)');
  const previewContainers = document.querySelectorAll('.anki-preview-container');
  
  const previewFrontWord = document.getElementById('preview-front-word');
  const previewBackHtmlRender = document.getElementById('preview-back-html-render');
  
  // Field Editor inputs
  const fieldBaseForm = document.getElementById('field-base-form');
  const fieldPos = document.getElementById('field-pos');
  const fieldArticle = document.getElementById('field-article');
  const fieldGender = document.getElementById('field-gender');
  const fieldMeaning = document.getElementById('field-meaning');
  const fieldPronunciation = document.getElementById('field-pronunciation');
  const customFieldsContainer = document.getElementById('custom-fields-container');
  const fieldCoreImage = document.getElementById('field-core-image');
  const fieldEtymology = document.getElementById('field-etymology');
  const fieldExampleEn = document.getElementById('field-example-en');
  const fieldExampleJa = document.getElementById('field-example-ja');
  
  const generateCustomFieldsCb = document.getElementById('generate-custom-fields-cb');
  const cfLangSelect = document.getElementById('cf-lang-select');
  const cfDynamicList = document.getElementById('cf-dynamic-list');
  const addCfFieldBtn = document.getElementById('add-cf-field-btn');
  const saveCfBtn = document.getElementById('save-cf-btn');

  const addToAnkiBtn = document.getElementById('add-to-anki-btn');
  const recentList = document.getElementById('recent-list');
  
  // Modal Elements
  const deckModal = document.getElementById('deck-modal');
  const newDeckInput = document.getElementById('new-deck-input');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalCreateBtn = document.getElementById('modal-create-btn');
  
  const settingsModal = document.getElementById('settings-modal');
  const openSettingsBtn = document.getElementById('open-settings-btn');
  const settingsCloseBtn = document.getElementById('settings-close-btn');
  
  const licensesModal = document.getElementById('licenses-modal');
  const openLicensesBtn = document.getElementById('open-licenses-btn');
  const licensesCloseBtn = document.getElementById('licenses-close-btn');
  
  // Toast Element
  const toast = document.getElementById('toast');
  const toastMessage = toast.querySelector('.toast-message');
  let toastTimeout;
  let statusCheckPromise = null;

  // Initialize Language
  applyLanguage(state.appLang);

  renderRecentCards();

  // Restore language selections
  const savedSourceLang = localStorage.getItem('suguanki_source_lang');
  if (savedSourceLang && Array.from(sourceLangSelect.options).some(o => o.value === savedSourceLang)) {
    sourceLangSelect.value = savedSourceLang;
  }
  const savedTargetLang = localStorage.getItem('suguanki_target_lang');
  if (savedTargetLang && Array.from(targetLangSelect.options).some(o => o.value === savedTargetLang)) {
    targetLangSelect.value = savedTargetLang;
  }
  // Map retired model IDs saved by older versions to their current replacements
  const legacyModelMap = SuguAnkiGemini.LEGACY_MODEL_MAP;
  let savedModel = localStorage.getItem('suguanki_model');
  if (savedModel && legacyModelMap[savedModel]) {
    savedModel = legacyModelMap[savedModel];
    localStorage.setItem('suguanki_model', savedModel);
  }
  if (savedModel && Array.from(modelSelect.options).some(o => o.value === savedModel)) {
    modelSelect.value = savedModel;
  }

  sourceLangSelect.addEventListener('change', () => {
    localStorage.setItem('suguanki_source_lang', sourceLangSelect.value);
  });
  targetLangSelect.addEventListener('change', () => {
    localStorage.setItem('suguanki_target_lang', targetLangSelect.value);
  });
  modelSelect.addEventListener('change', () => {
    localStorage.setItem('suguanki_model', modelSelect.value);
  });

  const savedAppTheme = localStorage.getItem('suguanki_app_theme') || 'default';
  if (appThemeSelect && Array.from(appThemeSelect.options).some(o => o.value === savedAppTheme)) {
    appThemeSelect.value = savedAppTheme;
  }
  document.documentElement.setAttribute('data-theme', savedAppTheme);

  // Must match the fallback in getCardCss() so the setting shows the theme actually used
  const savedCardTheme = localStorage.getItem('suguanki_card_theme') || 'modern-dark';
  if (cardThemeSelect && Array.from(cardThemeSelect.options).some(o => o.value === savedCardTheme)) {
    cardThemeSelect.value = savedCardTheme;
  }

  if (appThemeSelect) {
    appThemeSelect.addEventListener('change', () => {
      const theme = appThemeSelect.value;
      localStorage.setItem('suguanki_app_theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
    });
  }

  if (cardThemeSelect) {
    cardThemeSelect.addEventListener('change', () => {
      localStorage.setItem('suguanki_card_theme', cardThemeSelect.value);
      if (state.currentData) {
        updatePreview(state.currentData);
      }
    });
  }

  // Restore and handle prerelease toggle state
  if (allowPrereleaseCb) {
    const savedAllowPrerelease = localStorage.getItem('suguanki_allow_prerelease') === 'true';
    allowPrereleaseCb.checked = savedAllowPrerelease;
    allowPrereleaseCb.addEventListener('change', (e) => {
      localStorage.setItem('suguanki_allow_prerelease', e.target.checked);
    });
  }

  const appColors = {
    'default': ['#2f2f31', '#3a3a3c', '#59adeb'],
    'modern-dark': ['#0a0a12', '#1a1a2e', '#6366f1'],
    'nord': ['#2e3440', '#3b4252', '#88c0d0'],
    'dracula': ['#282a36', '#44475a', '#ff79c6'],
    'light': ['#f8fafc', '#ffffff', '#3b82f6']
  };

  const cardColors = {
    'default': ['#3a3a3c', '#59adeb', '#e25d5d', '#50b050'],
    'modern-dark': ['#1e1e2e', '#89b4fa', '#f38ba8', '#a6e3a1'],
    'modern-light': ['#ffffff', '#1e3a8a', '#9d174d', '#065f46'],
    'nord-dark': ['#3b4252', '#81a1c1', '#b48ead', '#a3be8c']
  };

  function makeCustomSelect(selectElement, colorsMap) {
    if (!selectElement) return;
    
    selectElement.style.display = 'none';
    
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    
    const display = document.createElement('div');
    display.className = 'custom-select-display';
    
    const optionsList = document.createElement('div');
    optionsList.className = 'custom-select-options hide';
    
    Array.from(selectElement.options).forEach(opt => {
      const item = document.createElement('div');
      item.className = 'custom-select-option';
      item.dataset.value = opt.value;
      
      const colors = colorsMap[opt.value] || [];
      const swatchesHtml = colors.map(c => `<div class="mini-swatch" style="background: ${c};" title="${c}"></div>`).join('');
      
      item.innerHTML = `<span>${opt.text}</span><div class="swatches-container">${swatchesHtml}</div>`;
      
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        selectElement.value = opt.value;
        updateDisplay();
        optionsList.classList.add('hide');
        selectElement.dispatchEvent(new Event('change'));
      });
      optionsList.appendChild(item);
    });

    function updateDisplay() {
      const opt = selectElement.options[selectElement.selectedIndex];
      if (!opt) return;
      const colors = colorsMap[opt.value] || [];
      const swatchesHtml = colors.map(c => `<div class="mini-swatch" style="background: ${c};" title="${c}"></div>`).join('');
      display.innerHTML = `<span>${opt.text}</span><div class="swatches-container">${swatchesHtml}</div>`;
    }

    display.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = optionsList.classList.contains('hide');
      document.querySelectorAll('.custom-select-options').forEach(el => el.classList.add('hide'));
      if (isHidden) optionsList.classList.remove('hide');
    });

    document.addEventListener('click', () => {
      optionsList.classList.add('hide');
    });

    updateDisplay();
    wrapper.appendChild(display);
    wrapper.appendChild(optionsList);
    selectElement.parentNode.insertBefore(wrapper, selectElement.nextSibling);
  }

  // Initialize custom selects
  makeCustomSelect(appThemeSelect, appColors);
  makeCustomSelect(cardThemeSelect, cardColors);

  if (swapLangBtn) {
    swapLangBtn.addEventListener('click', () => {
      const temp = sourceLangSelect.value;
      // "Auto-detect" exists only as a source language, so it cannot be swapped into the target
      if (!Array.from(targetLangSelect.options).some(o => o.value === temp)) return;
      sourceLangSelect.value = targetLangSelect.value;
      targetLangSelect.value = temp;
      localStorage.setItem('suguanki_source_lang', sourceLangSelect.value);
      localStorage.setItem('suguanki_target_lang', targetLangSelect.value);
    });
  }

  // --- Translation Engine ---
  function applyLanguage(lang) {
    state.appLang = lang;
    appLangSelect.value = lang;
    document.documentElement.lang = lang;

    // Update all static texts with data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        // If it's the tip, we might want to preserve <code> tags, so use innerHTML
        if (key === 'api_key_tip' || key === 'edit_tip' || key === 'new_deck_desc') {
          el.innerHTML = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });

    // Android keeps the key in app storage, not in a .env file
    if (isAndroidApp) {
      document.querySelector('[data-i18n="api_key_tip"]').textContent = translations[lang].api_key_tip_android;
    }

    // Update placeholders and tooltips
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = translations[lang][el.getAttribute('data-i18n-placeholder')];
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      el.title = translations[lang][el.getAttribute('data-i18n-title')];
    });

    // Update language select option texts dynamically
    if (sourceLangSelect && targetLangSelect) {
      const currentSource = sourceLangSelect.value;
      const currentTarget = targetLangSelect.value;
      
      Array.from(sourceLangSelect.options).forEach(opt => {
        const val = opt.value;
        if (languageNames[lang] && languageNames[lang][val]) {
          opt.textContent = languageNames[lang][val];
        }
      });
      
      Array.from(targetLangSelect.options).forEach(opt => {
        const val = opt.value;
        if (languageNames[lang] && languageNames[lang][val]) {
          opt.textContent = languageNames[lang][val];
        }
      });
      
      if (cfLangSelect) {
        const currentCfLang = cfLangSelect.value;
        cfLangSelect.innerHTML = '';
        Array.from(sourceLangSelect.options).forEach(opt => {
          const newOpt = document.createElement('option');
          newOpt.value = opt.value;
          newOpt.textContent = opt.textContent;
          cfLangSelect.appendChild(newOpt);
        });
        if (currentCfLang) cfLangSelect.value = currentCfLang;
      }
      
      sourceLangSelect.value = currentSource;
      targetLangSelect.value = currentTarget;
    }

    // Refresh UI components that contain dynamic language text
    updateAnkiStatusUI(state.ankiConnected);
    updateGeminiStatusUI(state.geminiConfigured);
    renderRecentCards();
    if (state.scanUi) state.scanUi.render();
    if (state.setupUi) state.setupUi.render();
  }

  appLangSelect.addEventListener('change', () => {
    const selectedLang = appLangSelect.value;
    localStorage.setItem('suguanki_app_lang', selectedLang);
    applyLanguage(selectedLang);
    if (state.currentData) {
      updatePreview(state.currentData);
    }
  });

  // --- API / Backend Interactions ---
  const ANKI_CONNECT_URL = 'http://127.0.0.1:8765';

  async function callAnkiConnect(action, params = {}) {
    if (isAndroidApp) {
      try {
        const { AnkiDroid } = window.Capacitor.Plugins;
        if (action === 'deckNames') {
          const result = await AnkiDroid.getDecks();
          return result.decks;
        } else if (action === 'createDeck') {
          await AnkiDroid.createDeck({ deckName: params.deck });
          return true;
        } else if (action === 'addNote') {
          const result = await AnkiDroid.addNote({
            deckName: params.note.deckName,
            fields: params.note.fields
          });
          return result;
        } else if (action === 'findNotes') {
          return (await AnkiDroid.findNotes({ query: params.query })).notes;
        } else if (action === 'modelNames') {
          return ['SuguAnki', 'Basic', '基本'];
        } else if (action === 'createModel') {
          return true;
        }
        throw new Error(`Unsupported native action: ${action}`);
      } catch (error) {
        console.error('Native AnkiDroid Error:', error);
        throw new Error(error.message || `AnkiDroid connection failed.`);
      }
    } else {
      try {
        const response = await fetch('/api/anki/proxy', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            action,
            params,
          }),
        });
        const data = await response.json();
        if (data.error) {
          throw new Error(data.error);
        }
        return data.result;
      } catch (error) {
        console.error(`AnkiConnect Error (${action}):`, error.message);
        if (error.message === 'Failed to fetch' || error.message.includes('NetworkError')) {
          throw new Error(`AnkiConnect connection failed. Please ensure Anki or AnkiDroid is running and API integration is enabled.`);
        }
        throw error;
      }
    }
  }

  // HTML of all fields of each note matching a search in Anki's browser syntax
  async function searchNotes(query) {
    const result = await callAnkiConnect('findNotes', { query });
    if (isAndroidApp || result.length === 0) return result;
    const notes = await callAnkiConnect('notesInfo', { notes: result });
    return notes.map(note => Object.values(note.fields).map(field => field.value).join(''));
  }

  // Words that already have a card, as a Map (see registered.js), or null if Anki can't be
  // searched. The lookup is a convenience, so that is not reported as an error.
  async function findRegistered(words, sourceLang) {
    if (!state.ankiConnected) return null;
    try {
      return await SuguAnkiRegistered.find(searchNotes, words, sourceLang);
    } catch (error) {
      console.warn('Failed to look up registered words:', error);
      return null;
    }
  }

  // Check Configuration & Anki Connection.
  // Concurrent calls share one check; background checks (silent) don't show error toasts.
  // The setup guide explains the Android permission before asking for it.
  function checkSystemStatus({ silent = false, askPermission = !state.setupUi.isOpen() && !state.setupUi.isFirstRun() } = {}) {
    if (!statusCheckPromise) {
      statusCheckPromise = runSystemStatusCheck(silent, askPermission).finally(() => { statusCheckPromise = null; });
    }
    return statusCheckPromise;
  }

  async function runSystemStatusCheck(silent, askPermission) {
    try {
      // 1. Check Gemini config
      if (isAndroidApp) {
        // Android: Check localStorage
        const savedApiKey = localStorage.getItem('suguanki_gemini_api_key');
        state.geminiConfigured = !!savedApiKey;
      } else {
        // Windows: Check from backend
        const configRes = await fetch('/api/config');
        if (configRes.ok) {
          const config = await configRes.json();
          state.geminiConfigured = config.geminiConfigured;
        } else {
          state.geminiConfigured = false;
        }
      }
      
      updateGeminiStatusUI(state.geminiConfigured);

      // 2. Request Android permission if native app
      if (isAndroidApp) {
        const plugins = window.Capacitor.Plugins;
        if (!plugins || !plugins.AnkiDroid) {
          throw new Error(translations[state.appLang].android_plugin_missing);
        }
        const { AnkiDroid } = plugins;
        let permStatus = await AnkiDroid.checkPermission();
        state.ankiInstalled = permStatus.installed;
        if (!permStatus.granted && askPermission) {
          permStatus = await AnkiDroid.requestPermission();
        }
        state.ankiPermission = permStatus.granted;
        if (!permStatus.granted) {
          throw new Error(translations[state.appLang].android_permission_denied);
        }
      }

      // 3. Check Anki connectivity
      const decks = await callAnkiConnect('deckNames');
      state.ankiConnected = true;
      state.ankiError = null;
      state.decks = decks;
      updateAnkiStatusUI(true);
      populateDecks(state.decks);
    } catch (error) {
      console.error('Status check failed:', error);
      state.ankiConnected = false;
      state.ankiError = error.message;
      updateAnkiStatusUI(false, error.message);
      disableAnkiControls();
      if (!silent) {
        showToast(translations[state.appLang].toast_anki_error + error.message, 'error');
      }
    }
  }

  // Throws if Gemini doesn't accept the key
  async function checkGeminiKey(key) {
    if (isAndroidApp) {
      await SuguAnkiGemini.checkKey({ apiKey: key, model: modelSelect.value });
      return;
    }
    const response = await fetch('/api/config/check', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ geminiApiKey: key, model: modelSelect.value })
    });
    if (!response.ok) throw new Error((await response.json()).error);
  }

  async function saveGeminiKey(key) {
    if (isAndroidApp) {
      // Android: Save to localStorage
      localStorage.setItem('suguanki_gemini_api_key', key);
    } else {
      // Windows: Save via backend
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ geminiApiKey: key })
      });
      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || 'Failed to save API key');
      }
    }
    state.geminiConfigured = true;
    updateGeminiStatusUI(true);
  }

  // Save Gemini Key
  saveKeyBtn.addEventListener('click', async () => {
    const key = geminiKeyInput.value.trim();
    if (!key) {
      showToast(translations[state.appLang].toast_api_key_required, 'error');
      return;
    }

    saveKeyBtn.disabled = true;
    try {
      await saveGeminiKey(key);
      showToast(translations[state.appLang].toast_api_key_saved, 'success');
      geminiKeyInput.value = '';
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      saveKeyBtn.disabled = false;
    }
  });

  // Populate Deck dropdown
  function populateDecks(decks) {
    decks = (decks || []).filter(d => d); // Filter out null/empty strings
    deckSelect.innerHTML = '';
    
    // Re-enable controls if they were previously disabled
    deckSelect.disabled = false;
    newDeckBtn.disabled = false;

    if (decks.length === 0) {
      const opt = document.createElement('option');
      opt.value = '';
      opt.textContent = translations[state.appLang].no_decks || "デッキがありません"; // Placeholder
      deckSelect.appendChild(opt);
      return;
    }

    decks.forEach(deck => {
      const opt = document.createElement('option');
      opt.value = deck;
      opt.textContent = deck;
      deckSelect.appendChild(opt);
    });

    // Restore selected deck from localStorage
    const savedDeck = localStorage.getItem('suguanki_selected_deck');
    if (savedDeck && decks.includes(savedDeck)) {
      deckSelect.value = savedDeck;
    } else {
      // Find Default deck if available, else first
      const defaultOpt = decks.find(d => d.toLowerCase() === 'default') || decks[0];
      deckSelect.value = defaultOpt;
    }
  }

  deckSelect.addEventListener('change', () => {
    localStorage.setItem('suguanki_selected_deck', deckSelect.value);
  });

  // Create New Deck Modal events
  newDeckBtn.addEventListener('click', () => {
    if (!state.ankiConnected) {
      showToast(translations[state.appLang].toast_anki_disconnected, 'error');
      return;
    }
    deckModal.classList.remove('hide');
    newDeckInput.value = '';
    newDeckInput.focus();
  });

  modalCancelBtn.addEventListener('click', () => {
    deckModal.classList.add('hide');
  });

  modalCreateBtn.addEventListener('click', async () => {
    const deckName = newDeckInput.value.trim();
    if (!deckName) {
      showToast(translations[state.appLang].toast_enter_deck_name, 'error');
      return;
    }

    modalCreateBtn.disabled = true;
    try {
      await callAnkiConnect('createDeck', { deck: deckName });
      showToast(translations[state.appLang].toast_deck_created.replace('{name}', deckName), 'success');
      
      // Refresh decks list (createDeck also succeeds for an existing deck)
      if (!state.decks.includes(deckName)) {
        state.decks.push(deckName);
      }
      populateDecks(state.decks);
      deckSelect.value = deckName;
      localStorage.setItem('suguanki_selected_deck', deckName);
      state.setupUi.render();

      deckModal.classList.add('hide');
    } catch (error) {
      showToast(error.message, 'error');
    } finally {
      modalCreateBtn.disabled = false;
    }
  });

  // Settings Modal events
  openSettingsBtn.addEventListener('click', () => {
    settingsModal.classList.remove('hide');
    checkSystemStatus();
  });

  settingsCloseBtn.addEventListener('click', () => {
    settingsModal.classList.add('hide');
  });

  // Licenses Modal events
  if (openLicensesBtn && licensesModal && licensesCloseBtn) {
    openLicensesBtn.addEventListener('click', () => {
      licensesModal.classList.remove('hide');
    });

    licensesCloseBtn.addEventListener('click', () => {
      licensesModal.classList.add('hide');
    });
  }

  // Custom Fields Settings Logic
  function getCustomFieldsConfig() {
    return JSON.parse(localStorage.getItem('suguanki_custom_fields_config') || '{}');
  }

  function renderCustomFieldsList(fields) {
    if (!cfDynamicList) return;
    cfDynamicList.innerHTML = '';
    if (!fields || fields.length === 0) {
      fields = [''];
    }
    fields.forEach((val) => {
      addCustomFieldInput(val);
    });
  }

  function addCustomFieldInput(val = '') {
    const div = document.createElement('div');
    div.style.display = 'flex';
    div.style.gap = '4px';

    const input = document.createElement('input');
    input.type = 'text';
    input.value = val;
    input.placeholder = translations[state.appLang].cf_placeholder;
    input.setAttribute('data-i18n-placeholder', 'cf_placeholder');
    input.className = 'cf-item-input';
    input.style.flex = '1';

    const rmBtn = document.createElement('button');
    rmBtn.className = 'btn btn-icon-only';
    rmBtn.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    rmBtn.style.width = '32px';
    rmBtn.style.padding = '0';
    rmBtn.style.background = 'rgba(255,0,0,0.1)';
    rmBtn.style.color = '#f38ba8';
    rmBtn.onclick = () => {
      div.remove();
    };

    div.appendChild(input);
    div.appendChild(rmBtn);
    cfDynamicList.appendChild(div);
  }

  if (addCfFieldBtn) {
    addCfFieldBtn.addEventListener('click', () => {
      addCustomFieldInput('');
    });
  }

  function loadCustomFieldsForLang(langValue) {
    const config = getCustomFieldsConfig();
    const valString = config[langValue] || '';
    const fields = valString ? valString.split(',').map(s => s.trim()).filter(s => s) : [];
    renderCustomFieldsList(fields);
  }

  if (cfLangSelect) {
    cfLangSelect.addEventListener('change', () => {
      loadCustomFieldsForLang(cfLangSelect.value);
    });
    // Show the saved fields for the initially selected language
    loadCustomFieldsForLang(cfLangSelect.value);
  }

  if (saveCfBtn) {
    saveCfBtn.addEventListener('click', () => {
      const langValue = cfLangSelect.value;
      const inputs = cfDynamicList.querySelectorAll('.cf-item-input');
      const vals = [];
      inputs.forEach(input => {
        const v = input.value.trim();
        // remove commas from input to avoid breaking the serialization format
        if (v) vals.push(v.replace(/,/g, ''));
      });
      const valString = vals.join(',');
      const config = getCustomFieldsConfig();
      if (valString) {
        config[langValue] = valString;
      } else {
        delete config[langValue];
      }
      localStorage.setItem('suguanki_custom_fields_config', JSON.stringify(config));
      showToast(translations[state.appLang].toast_cf_saved, 'success');
    });
  }

  // Initialize and persist Custom Fields toggle
  const enableCustomFields = localStorage.getItem('suguanki_enable_custom_fields') === 'true';
  if (generateCustomFieldsCb) {
    generateCustomFieldsCb.checked = enableCustomFields;
    generateCustomFieldsCb.addEventListener('change', (e) => {
      localStorage.setItem('suguanki_enable_custom_fields', e.target.checked);
    });
  }

  // Translated text with {name} placeholders filled in
  function t(key, vars = {}) {
    return translations[state.appLang][key].replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
  }

  function getCustomFieldsList(sourceLang) {
    if (!generateCustomFieldsCb.checked) return [];
    const value = getCustomFieldsConfig()[sourceLang] || '';
    return value.split(',').map(s => s.trim()).filter(s => s);
  }

  // Calls Gemini directly on Android, or through the local backend on desktop.
  // action: 'generate' | 'scan' (same names as in gemini.js)
  async function callGemini(action, params) {
    const request = { model: modelSelect.value, ...params };
    if (isAndroidApp) {
      const apiKey = localStorage.getItem('suguanki_gemini_api_key');
      if (!apiKey) throw new Error("API Key is missing from localStorage");
      return SuguAnkiGemini[action]({ apiKey, ...request });
    }

    const endpoints = {
      generate: '/api/generate',
      scan: '/api/scan',
      normalizeWords: '/api/normalize-words',
      labelWords: '/api/label-words'
    };
    const response = await fetch(endpoints[action], {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });
    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      const error = new Error(errJson.error || `Server returned HTTP ${response.status}`);
      error.retryAfter = errJson.retryAfter; // see getRetryAfter in gemini.js
      throw error;
    }
    return response.json();
  }

  function isQuotaError(error) {
    return /HTTP 429/.test(error.message);
  }

  function showGeminiError(error) {
    // Free tier quota exceeded: suggest waiting or switching models
    const hint = isQuotaError(error) ? translations[state.appLang].toast_quota_exceeded + '\n' : '';
    showToast(hint + error.message, 'error');
  }

  // Generate Vocab Card Action
  vocabForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const word = wordInput.value.trim();
    if (!word) return;

    if (!state.geminiConfigured) {
      showToast(translations[state.appLang].toast_gemini_key_required, 'warning');
      return;
    }

    // Toggle loading UI
    state.generating = true;
    generateBtn.disabled = true;
    generateBtnText.textContent = translations[state.appLang].generating;
    generateSpinner.classList.remove('hide');
    previewPlaceholder.classList.remove('hide');
    previewContent.classList.add('hide');

    try {
      const sourceLang = sourceLangSelect.value;
      const targetLang = targetLangSelect.value;
      const registered = (await findRegistered([word], sourceLang))?.get(word);
      if (registered && !confirm(t('confirm_generate_registered', { word, meaning: registered[0].meaning }))) return;

      const parsedData = await callGemini('generate', {
        word, sourceLang, targetLang, customFieldsList: getCustomFieldsList(sourceLang)
      });

      // Card labels stay in the language the card was generated for,
      // even if the language selector is changed afterwards
      parsedData.targetLang = targetLang;
      parsedData.allowDuplicate = !!registered; // already confirmed above
      state.currentData = parsedData;
      showToast(translations[state.appLang].toast_gen_complete, 'success');
    } catch (error) {
      showGeminiError(error);
    } finally {
      state.generating = false;
      // Show the new card, or bring back the previous one if generation failed
      if (state.currentData) showCard(state.currentData);
      generateBtn.disabled = false;
      generateBtnText.textContent = translations[state.appLang].generate_btn;
      generateSpinner.classList.add('hide');
    }
  });

  // Show a card in the preview and the field editor
  function showCard(data) {
    state.currentData = data;
    populateFieldsEditor(data);
    updatePreview(data);
    previewPlaceholder.classList.add('hide');
    previewContent.classList.remove('hide');
    state.scanUi.render(); // highlights the opened card
    scrollToPreview();
  }

  function clearCard() {
    previewPlaceholder.classList.remove('hide');
    previewContent.classList.add('hide');
    state.currentData = null;
  }

  // In the single-column layout the preview can end up below the visible area
  function scrollToPreview() {
    if (!window.matchMedia('(max-width: 900px)').matches) return;
    if (previewContent.getBoundingClientRect().top > window.innerHeight / 2) {
      previewContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Populate Input Fields
  function populateFieldsEditor(data) {
    fieldBaseForm.value = data.baseForm;
    fieldPos.value = data.partOfSpeech || '';
    fieldPronunciation.value = data.pronunciation || '';
    fieldArticle.value = data.article || '';
    fieldGender.value = data.gender || 'none';
    fieldMeaning.value = data.meaning;
    fieldCoreImage.value = data.coreImage;
    fieldEtymology.value = data.etymology || '';
    fieldExampleEn.value = data.exampleSentence.original;
    fieldExampleJa.value = data.exampleSentence.translation;

    customFieldsContainer.innerHTML = '';
    if (data.customFields && Array.isArray(data.customFields)) {
      data.customFields.forEach((cf, index) => {
        const div = document.createElement('div');
        div.className = 'field-item';
        const span = document.createElement('span');
        span.className = 'field-name';
        span.textContent = cf.fieldName;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = cf.value;
        input.dataset.index = index;

        input.addEventListener('input', (e) => {
          if (state.currentData && state.currentData.customFields) {
            state.currentData.customFields[e.target.dataset.index].value = e.target.value;
            updatePreview(state.currentData);
          }
        });

        div.appendChild(span);
        div.appendChild(input);
        customFieldsContainer.appendChild(div);
      });
    }
  }

  // Update visual card previews based on values
  function updatePreview(data) {
    previewFrontWord.innerHTML = generateFrontHtml(data);
    previewBackHtmlRender.innerHTML = generateBackHtml(data);
  }

  // Watch Field Editor changes to dynamically update preview
  const liveInputs = [fieldBaseForm, fieldPos, fieldPronunciation, fieldArticle, fieldGender, fieldMeaning, fieldCoreImage, fieldEtymology, fieldExampleEn, fieldExampleJa];
  liveInputs.forEach(input => {
    const eventName = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventName, () => {
      if (!state.currentData) return;

      // Update state data from fields
      state.currentData.baseForm = fieldBaseForm.value;
      state.currentData.partOfSpeech = fieldPos.value;
      state.currentData.pronunciation = fieldPronunciation.value;
      state.currentData.article = fieldArticle.value;
      state.currentData.gender = fieldGender.value;
      state.currentData.meaning = fieldMeaning.value;
      state.currentData.coreImage = fieldCoreImage.value;
      state.currentData.etymology = fieldEtymology.value;
      state.currentData.exampleSentence = {
        original: fieldExampleEn.value,
        translation: fieldExampleJa.value
      };

      updatePreview(state.currentData);
    });
  });

  // Returns the selected deck, or null after telling the user what is missing
  function getTargetDeck() {
    if (!state.ankiConnected) {
      showToast(translations[state.appLang].toast_anki_disconnected, 'error');
      return null;
    }
    if (!deckSelect.value) {
      showToast(translations[state.appLang].toast_select_deck, 'error');
      return null;
    }
    return deckSelect.value;
  }

  // Registering and generating a card must not overlap: both replace the current card
  function setRegistering(registering) {
    state.registering = registering;
    addToAnkiBtn.disabled = registering;
    generateBtn.disabled = registering || state.generating;
  }

  function isDuplicateError(error) {
    return /duplicate/i.test(error.message);
  }

  // Add one card to Anki and to the recent list.
  // Fails with a duplicate error if the card exists, unless data.allowDuplicate is set.
  async function registerCard(data, deckName) {
    const { baseForm, meaning } = data;
    const allowDuplicate = !!data.allowDuplicate;
    if (isAndroidApp && !allowDuplicate) {
      // AnkiDroid adds duplicates without an error, so apply the rule desktop Anki uses
      const cards = (await findRegistered([baseForm]))?.get(baseForm) || [];
      if (cards.some(card => card.word === baseForm.trim() && card.article === (data.article || '').trim())) {
        throw new Error('duplicate');
      }
    }
    const fields = { Front: generateFrontHtml(data), Back: generateBackHtml(data) };
    const modelName = 'SuguAnki Basic';

    // On Android the native plugin picks the note type itself and only supports
    // deckNames / createDeck / addNote, so the note type setup is desktop-only.
    const models = isAndroidApp ? null : await callAnkiConnect('modelNames');
    if (!isAndroidApp && (!models || !models.includes(modelName))) {
      await callAnkiConnect('createModel', {
        modelName,
        inOrderFields: ["Front", "Back"],
        css: ".card {\n font-family: arial;\n font-size: 20px;\n text-align: center;\n color: black;\n background-color: white;\n}\n",
        isCloze: false,
        cardTemplates: [
          {
            Name: "Card 1",
            Front: "{{Front}}",
            Back: "{{FrontSide}}\n<hr id=answer>\n{{Back}}"
          }
        ]
      });
    }

    const res = await callAnkiConnect('addNote', {
      note: {
        deckName,
        modelName,
        fields,
        options: {
          allowDuplicate,
        },
        tags: ['SuguAnki']
      }
    });

    if (res && res.result === null) {
      throw new Error(res.error);
    }

    saveToRecent(baseForm, meaning, deckName);
    return { cardGenerated: !(res && res.cardsGenerated === 0) };
  }

  // Register to Anki
  addToAnkiBtn.addEventListener('click', async () => {
    if (!state.currentData || state.generating) return;
    const deckName = getTargetDeck();
    if (!deckName) return;

    const data = state.currentData;
    setRegistering(true);
    try {
      let result;
      try {
        result = await registerCard(data, deckName);
      } catch (error) {
        if (!isDuplicateError(error)) throw error;
        if (!confirm(t('confirm_add_duplicate', { word: data.baseForm }))) return;
        data.allowDuplicate = true;
        result = await registerCard(data, deckName);
      }
      const { cardGenerated } = result;
      if (cardGenerated) {
        showToast(translations[state.appLang].toast_add_success.replace('{name}', deckName), 'success');
      } else {
        showToast(translations[state.appLang].toast_no_cards_generated, 'error');
      }

      const isScannedCard = state.scanUi.markAdded(data);
      // Clear input and reset preview, unless another scanned card was opened meanwhile
      if (state.currentData === data) clearCard();
      if (!isScannedCard) {
        wordInput.value = '';
        wordInput.focus();
      }
    } catch (error) {
      showToast(translations[state.appLang].toast_add_error + error.message, 'error');
    } finally {
      setRegistering(false);
    }
  });

  // Keyboard shortcut to add card (Ctrl+Enter or Cmd+Enter)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      // Only register the card the user can actually see
      const cardVisible = state.currentData && !previewContent.classList.contains('hide');
      const modalOpen = document.querySelector('.modal-overlay:not(.hide)');
      if (cardVisible && !modalOpen && !addToAnkiBtn.disabled) {
        e.preventDefault();
        addToAnkiBtn.click();
      }
    }
  });

  // --- UI Helpers ---

  // HTML escaping utility
  function escapeHtml(str, replaceLineBreaks = false) {
    if (!str) return '';
    let escaped = str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
    if (replaceLineBreaks) {
      escaped = escaped.replace(/\n/g, "<br>");
    }
    return escaped;
  }

  // Get CSS for Anki Card based on theme
  function getCardCss() {
    const theme = localStorage.getItem('suguanki_card_theme') || 'modern-dark';
    let bgCol, txtCol, borderCol, accent1, bgAcc1, accent2, bgAcc2, accent3, bgAcc3, accent4, bgAcc4, labelCol;

    if (theme === 'modern-light') {
      bgCol = '#ffffff'; txtCol = '#1e293b'; borderCol = '#e2e8f0'; labelCol = '#64748b';
      accent1 = '#1e3a8a'; bgAcc1 = '#eff6ff'; // Blue
      accent2 = '#9d174d'; bgAcc2 = '#fdf2f8'; // Pink
      accent3 = '#065f46'; bgAcc3 = '#ecfdf5'; // Green
      accent4 = '#7c3aed'; bgAcc4 = '#f5f3ff'; // Purple
    } else if (theme === 'nord-dark') {
      bgCol = '#3b4252'; txtCol = '#eceff4'; borderCol = '#4c566a'; labelCol = '#d8dee9';
      accent1 = '#81a1c1'; bgAcc1 = 'rgba(129, 161, 193, 0.15)'; // Blue
      accent2 = '#b48ead'; bgAcc2 = 'rgba(180, 142, 173, 0.15)'; // Purple/Pink
      accent3 = '#a3be8c'; bgAcc3 = 'rgba(163, 190, 140, 0.15)'; // Green
      accent4 = '#ebcb8b'; bgAcc4 = 'rgba(235, 203, 139, 0.15)'; // Yellow
    } else if (theme === 'modern-dark') {
      bgCol = '#1e1e2e'; txtCol = '#cdd6f4'; borderCol = '#313244'; labelCol = '#a6adc8';
      accent1 = '#89b4fa'; bgAcc1 = 'rgba(137, 180, 250, 0.15)';
      accent2 = '#f38ba8'; bgAcc2 = 'rgba(243, 139, 168, 0.15)';
      accent3 = '#a6e3a1'; bgAcc3 = 'rgba(166, 227, 161, 0.15)';
      accent4 = '#cba6f7'; bgAcc4 = 'rgba(203, 166, 247, 0.15)';
    } else {
      // default (Anki Classic Dark)
      bgCol = '#3a3a3c'; txtCol = '#f5f5f5'; borderCol = '#4a4a4c'; labelCol = '#999999';
      accent1 = '#59adeb'; bgAcc1 = 'transparent';
      accent2 = '#e25d5d'; bgAcc2 = 'transparent';
      accent3 = '#50b050'; bgAcc3 = 'transparent';
      accent4 = '#e5b567'; bgAcc4 = 'transparent';
    }

    return `
<style>
  .anki-card-container, .anki-card-container *,
  .anki-front-container, .anki-front-container * {
    box-sizing: border-box;
  }
  .anki-front-container {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    text-align: center !important;
    font-size: 2.2rem;
    font-weight: 800;
    max-width: 550px;
    margin: 10px auto;
    padding: 30px 20px;
    background: ${bgCol};
    color: ${txtCol};
    border-radius: 12px;
    border: 1px solid ${borderCol};
  }
  .anki-card-container {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    text-align: left !important;
    max-width: 550px;
    margin: 10px auto;
    padding: 18px;
    background: ${bgCol};
    color: ${txtCol};
    border-radius: 12px;
    border: 1px solid ${borderCol};
    font-size: 15px;
  }
  .anki-article {
    font-size: 1.3rem;
    font-weight: 600;
    padding: 3px 10px;
    border-radius: 6px;
    vertical-align: middle;
    display: inline-block;
  }
  .gender-masculine {
    color: ${accent1};
    background: ${bgAcc1};
    border: 1px solid ${theme === 'default' ? 'transparent' : accent1};
  }
  .gender-feminine {
    color: ${accent2};
    background: ${bgAcc2};
    border: 1px solid ${theme === 'default' ? 'transparent' : accent2};
  }
  .gender-neuter {
    color: ${accent3};
    background: ${bgAcc3};
    border: 1px solid ${theme === 'default' ? 'transparent' : accent3};
  }
  .anki-word-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    font-size: 1.6rem;
    font-weight: 800;
    margin-top: 0;
    margin-bottom: 12px;
    color: ${accent1};
    border-bottom: 2px solid ${theme === 'default' ? borderCol : bgAcc1};
    padding-bottom: 6px;
    text-align: left !important;
  }
  .anki-section {
    margin-bottom: 12px;
    text-align: left !important;
  }
  .anki-label {
    font-size: 10px;
    color: ${labelCol};
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 3px;
    font-weight: 600;
    text-align: left !important;
  }
  .anki-value {
    line-height: 1.45;
    text-align: left !important;
  }
  .anki-value.meaning {
    font-weight: bold;
    color: ${accent2};
    font-size: 1.1rem;
    text-align: left !important;
  }
  .anki-value.core-image {
    color: ${accent4};
    background: ${theme === 'default' ? 'transparent' : bgAcc4};
    padding: ${theme === 'default' ? '0' : '8px 12px'};
    border-radius: 6px;
    border-left: 4px solid ${theme === 'default' ? 'transparent' : accent4};
    text-align: left !important;
  }
  .anki-value.etymology {
    color: ${accent1};
    background: ${theme === 'default' ? 'transparent' : bgAcc1};
    padding: ${theme === 'default' ? '0' : '8px 12px'};
    border-radius: 6px;
    border-left: 4px solid ${theme === 'default' ? 'transparent' : accent1};
    text-align: left !important;
  }
  .anki-value.example-en {
    font-style: italic;
    color: ${accent3};
    margin-bottom: 1px;
    text-align: left !important;
  }
  .anki-value.example-ja {
    font-size: 13px;
    color: ${theme === 'default' ? '#aaaaaa' : txtCol};
    text-align: left !important;
  }
  .anki-pos {
    font-size: 0.9rem;
    font-weight: 500;
    color: ${bgCol};
    background: ${labelCol};
    padding: 2px 8px;
    border-radius: 4px;
    vertical-align: middle;
    margin-left: 8px;
    display: inline-block;
  }
  .anki-pronunciation {
    font-size: 1.1rem;
    color: ${labelCol};
    margin-left: 8px;
    font-weight: normal;
  }
</style>
`;
  }

  function getGenderClass(gender) {
    return ['masculine', 'feminine', 'neuter'].includes(gender) ? `gender-${gender}` : '';
  }

  // Construct card Front HTML for Anki
  function generateFrontHtml(data) {
    const showArticle = data.article && data.article.trim() !== '';
    const genderClass = getGenderClass(data.gender);
    
    return getCardCss() + `
<div class="anki-front-container">
  ${showArticle ? `<span class="anki-article ${genderClass}">${escapeHtml(data.article)}</span>` : ''}
  <span class="anki-word-text">${escapeHtml(data.baseForm)}</span>
</div>
    `;
  }

  // Construct card Back HTML for Anki
  function generateBackHtml(data) {
    const showArticle = data.article && data.article.trim() !== '';
    const showPos = data.partOfSpeech && data.partOfSpeech.trim() !== '';
    const showPronunciation = data.pronunciation && data.pronunciation.trim() !== '';
    const genderClass = getGenderClass(data.gender);
    
    const labels = cardSubtitles[data.targetLang] || cardSubtitles['English'];

    let customFieldsHtml = '';
    if (data.customFields && Array.isArray(data.customFields)) {
      data.customFields.forEach(cf => {
        if (cf.value && cf.value.trim() !== '') {
          customFieldsHtml += `
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(cf.fieldName)}</div>
    <div class="anki-value">${escapeHtml(cf.value)}</div>
  </div>`;
        }
      });
    }

    return getCardCss() + `
<div class="anki-card-container">
  <h2 class="anki-word-header">
    ${showArticle ? `<span class="anki-article ${genderClass}">${escapeHtml(data.article)}</span>` : ''}
    <span class="anki-word-text">${escapeHtml(data.baseForm)}</span>
    ${showPronunciation ? `<span class="anki-pronunciation">/${escapeHtml(data.pronunciation)}/</span>` : ''}
    ${showPos ? `<span class="anki-pos">${escapeHtml(data.partOfSpeech)}</span>` : ''}
  </h2>
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(labels.meaning)}</div>
    <div class="anki-value meaning">${escapeHtml(data.meaning)}</div>
  </div>
  ${customFieldsHtml}
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(labels.coreImage)}</div>
    <div class="anki-value core-image">${escapeHtml(data.coreImage, true)}</div>
  </div>
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(labels.etymology)}</div>
    <div class="anki-value etymology">${escapeHtml(data.etymology, true)}</div>
  </div>
  ${data.inflectionTable && data.inflectionTable.trim() !== '' ? `
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(labels.inflectionTable)}</div>
    <div class="anki-value inflection-table">${typeof DOMPurify !== 'undefined' ? DOMPurify.sanitize(data.inflectionTable) : data.inflectionTable}</div>
  </div>` : ''}
  <div class="anki-section">
    <div class="anki-label">${escapeHtml(labels.example)}</div>
    <div class="anki-value example-en">${escapeHtml(data.exampleSentence.original)}</div>
    <div class="anki-value example-ja">${escapeHtml(data.exampleSentence.translation)}</div>
  </div>
</div>
    `;
  }

  // Status Badge UI updates
  function updateAnkiStatusUI(online, details = '') {
    if (!ankiStatusBadge) return;
    const textNode = ankiStatusBadge.querySelector('span:not(.status-dot)');
    if (online) {
      ankiStatusBadge.className = 'status-badge status-online';
      textNode.textContent = `${translations[state.appLang].status_connected}`;
      ankiStatusBadge.title = translations[state.appLang].status_connected_desc;
    } else {
      ankiStatusBadge.className = 'status-badge status-offline';
      textNode.textContent = `${translations[state.appLang].status_disconnected}`;
      ankiStatusBadge.title = details || translations[state.appLang].status_disconnected_desc;
    }
  }

  function updateGeminiStatusUI(configured) {
    if (!geminiStatusBadge) return;
    const textNode = geminiStatusBadge.querySelector('span:not(.status-dot)');
    if (configured) {
      geminiStatusBadge.className = 'status-badge status-online';
      textNode.textContent = `${translations[state.appLang].status_configured}`;
      geminiKeyInput.placeholder = '••••••••••••••••••••';
    } else {
      geminiStatusBadge.className = 'status-badge status-warning';
      textNode.textContent = `${translations[state.appLang].status_missing}`;
      geminiKeyInput.placeholder = 'AQ.… / AIza…';
    }
  }

  function disableAnkiControls() {
    deckSelect.innerHTML = `<option value="" disabled>${translations[state.appLang].status_disconnected}</option>`;
    deckSelect.disabled = true;
    newDeckBtn.disabled = true;
  }

  // Tab switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      previewContainers.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');

      if (tabId === 'front') {
        document.getElementById('card-preview-front').classList.add('active');
      } else if (tabId === 'back') {
        document.getElementById('card-preview-back').classList.add('active');
      } else if (tabId === 'fields-view') {
        document.getElementById('card-preview-fields').classList.add('active');
      }
    });
  });

  // Settings Tab switching
  const settingsTabBtns = document.querySelectorAll('.settings-tab-btn');
  const settingsTabContents = document.querySelectorAll('.settings-tab-content');
  
  settingsTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      settingsTabBtns.forEach(b => b.classList.remove('active'));
      settingsTabContents.forEach(c => c.classList.add('hide'));

      btn.classList.add('active');
      const tabId = btn.getAttribute('data-tab');
      const targetContent = document.getElementById(tabId);
      if (targetContent) {
        targetContent.classList.remove('hide');
      }
    });
  });

  // Recent card storage & rendering
  function saveToRecent(word, meaning, deck) {
    const item = { word, meaning, deck, time: new Date().toLocaleTimeString() };
    state.recentCards.unshift(item);
    if (state.recentCards.length > 5) {
      state.recentCards.pop();
    }
    localStorage.setItem('suguanki_recent', JSON.stringify(state.recentCards));
    renderRecentCards();
  }

  function renderRecentCards() {
    if (!recentList) return;
    recentList.innerHTML = '';
    if (state.recentCards.length === 0) {
      recentList.innerHTML = `<p class="empty-state">${translations[state.appLang].recent_empty}</p>`;
      return;
    }

    state.recentCards.forEach(item => {
      const div = document.createElement('div');
      div.className = 'recent-item';
      div.innerHTML = `
        <span class="recent-item-word">${escapeHtml(item.word)}</span>
        <span class="recent-item-meaning">${escapeHtml(item.meaning)}</span>
        <span class="recent-item-deck">${escapeHtml(item.deck)}</span>
      `;
      recentList.appendChild(div);
    });
  }

  // Toast Notification handler
  function showToast(message, type = 'info') {
    clearTimeout(toastTimeout);
    
    toast.className = `toast toast-${type}`;
    toastMessage.textContent = message;
    toast.classList.remove('hide');

    toastTimeout = setTimeout(() => {
      toast.classList.add('hide');
    }, 4000);
  }

  // Compare semantic versioning strings (v1, v2).
  // Returns:
  //   1 if v1 > v2
  //  -1 if v1 < v2
  //   0 if v1 === v2
  function semverCompare(v1, v2) {
    const parse = (v) => {
      const parts = v.split('-');
      const main = parts[0].split('.').map(Number);
      const pre = parts[1] || null;
      return { main, pre };
    };
    
    const p1 = parse(v1);
    const p2 = parse(v2);
    
    for (let i = 0; i < Math.max(p1.main.length, p2.main.length); i++) {
      const n1 = p1.main[i] || 0;
      const n2 = p2.main[i] || 0;
      if (n1 > n2) return 1;
      if (n1 < n2) return -1;
    }
    
    if (p1.pre && !p2.pre) return -1;
    if (!p1.pre && p2.pre) return 1;
    if (p1.pre && p2.pre) {
      const pre1 = p1.pre.split('.');
      const pre2 = p2.pre.split('.');
      for (let i = 0; i < Math.max(pre1.length, pre2.length); i++) {
        const id1 = pre1[i];
        const id2 = pre2[i];
        if (id1 === undefined && id2 !== undefined) return -1;
        if (id1 !== undefined && id2 === undefined) return 1;
        
        const num1 = Number(id1);
        const num2 = Number(id2);
        
        if (!isNaN(num1) && !isNaN(num2)) {
          if (num1 > num2) return 1;
          if (num1 < num2) return -1;
        } else {
          if (id1 > id2) return 1;
          if (id1 < id2) return -1;
        }
      }
    }
    return 0;
  }

  // --- Android Auto Updater ---
  const CURRENT_APP_VERSION = "v1.3.0"; // Update this when releasing a new version
  
  async function checkForAndroidUpdate() {
    if (!isAndroidApp) return;
    try {
      const allowPrerelease = localStorage.getItem('suguanki_allow_prerelease') === 'true';
      let release;
      
      try {
        if (allowPrerelease) {
          const response = await fetch('https://api.github.com/repos/MICHICOM/SuguAnki/releases');
          if (!response.ok) return;
          const releases = await response.json();
          // Find the latest release that has an APK asset
          release = releases.find(r => r.assets && r.assets.some(a => a.name.endsWith('.apk')));
        } else {
          const response = await fetch('https://api.github.com/repos/MICHICOM/SuguAnki/releases/latest');
          if (!response.ok) return;
          release = await response.json();
        }
      } catch (networkError) {
        // Offline or GitHub unreachable: skip the background update check silently
        console.warn('Update check skipped:', networkError.message);
        return;
      }
      
      if (!release) return;
      const latestVersion = release.tag_name;
      if (!latestVersion) return;
      
      const cleanLatest = latestVersion.replace(/^v/, '');
      const cleanCurrent = CURRENT_APP_VERSION.replace(/^v/, '');
      
      if (latestVersion && semverCompare(cleanLatest, cleanCurrent) > 0) {
        // Find APK asset
        const apkAsset = (release.assets || []).find(a => a.name.endsWith('.apk'));
        if (!apkAsset) return;
        
        const confirmMsg = translations[state.appLang].update_available
          .replace('{latest}', latestVersion)
          .replace('{current}', CURRENT_APP_VERSION);
          
        const wantUpdate = confirm(confirmMsg);
        
        if (wantUpdate) {
          showToast(translations[state.appLang].update_downloading, "info");
          
          const { Filesystem, FileOpener } = window.Capacitor.Plugins;
          
          if (!Filesystem || !FileOpener) {
            throw new Error(translations[state.appLang].update_plugin_error);
          }
          
          // Download the APK
          const downloadRes = await Filesystem.downloadFile({
            url: apkAsset.browser_download_url,
            path: 'SuguAnki_update.apk',
            directory: 'CACHE' // Saving to cache directory
          });
          
          showToast(translations[state.appLang].update_ready, "success");
          
          // Open the APK to trigger Android installer
          await FileOpener.open({
            filePath: downloadRes.path,
            contentType: 'application/vnd.android.package-archive'
          });
        }
      }
    } catch (e) {
      console.error("AutoUpdate error:", e);
      showToast(translations[state.appLang].update_error + e.message, "error");
    }
  }

  // Page scan panel
  state.scanUi = SuguAnkiScan.init({
    state,
    isAndroidApp,
    t,
    getSourceLang: () => sourceLangSelect.value,
    getTargetLang: () => targetLangSelect.value,
    getCustomFieldsList,
    callGemini,
    findRegistered,
    isDuplicateError,
    isQuotaError,
    showGeminiError,
    showToast,
    showCard,
    clearCard,
    getTargetDeck,
    registerCard,
    setRegistering
  });

  // Setup guide
  state.setupUi = SuguAnkiSetup.init({
    state,
    isAndroidApp,
    t,
    checkSystemStatus,
    checkGeminiKey,
    saveGeminiKey,
    getSourceLang: () => sourceLangSelect.value,
    showToast,
    suggestWord(word) {
      wordInput.value = word;
      wordInput.focus();
      generateBtn.scrollIntoView({ block: 'center' });
    }
  });

  // First start: open the setup guide unless an older version is already set up
  async function checkStatusOnStart() {
    if (!state.setupUi.isFirstRun()) {
      checkSystemStatus();
      return;
    }
    await checkSystemStatus({ silent: true, askPermission: false });
    if (state.geminiConfigured) {
      state.setupUi.markDone();
      if (!state.ankiConnected) checkSystemStatus();
    } else {
      state.setupUi.open();
    }
  }

  // Initialize Status checks (must run after every declaration above;
  // calling it earlier hits the temporal dead zone of isAndroidApp etc.)
  // On Android, wait a moment for the Capacitor plugins to be ready.
  if (isAndroidApp) {
    setTimeout(checkStatusOnStart, 500);
  } else {
    checkStatusOnStart();
  }

  // Re-check Anki connection when window gains or loses focus if disconnected
  const handleWindowFocusBlur = () => {
    if (!state.ankiConnected) {
      checkSystemStatus({ silent: true });
    }
  };
  window.addEventListener('focus', handleWindowFocusBlur);
  window.addEventListener('blur', handleWindowFocusBlur);

  // Check for updates on startup with a slight delay
  if (isAndroidApp) {
    setTimeout(checkForAndroidUpdate, 2000);
  }

});
