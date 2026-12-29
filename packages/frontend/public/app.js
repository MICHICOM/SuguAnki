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
    // A key with "_wordbook" replaces the one without it while cards go to SuguAnki's own wordbook
    preview_placeholder_wordbook: "単語を入力して生成すると、ここにカードのプレビューが表示されます。",
    preview_front_tag_wordbook: "表面プレビュー",
    preview_back_tag_wordbook: "裏面プレビュー",
    toast_anki_disconnected_wordbook: "単語帳を開けませんでした。",
    toast_anki_error_wordbook: "単語帳のエラー: ",
    toast_add_success_wordbook: "\"{name}\" に登録しました！",
    card_theme_hint_wordbook: "登録済みのカードにも反映されます。",
    scan_checking_wordbook: "登録済みか確認中...",
    scan_registering_wordbook: "登録中... ({i}/{n})",
    scan_in_anki_wordbook: "登録済み",
    toast_scan_skipped_wordbook: "{n}語は登録済みのため、選択から外しました。",
    confirm_generate_registered_wordbook: "「{word}」は登録済みです。\n意味: {meaning}\n\nもう一度カードを作りますか？",
    confirm_add_duplicate_wordbook: "「{word}」のカードは登録済みです。もう1枚登録しますか？",
    setup_anki_ok_wordbook: "SuguAnkiの単語帳に保存します",
    setup_summary_anki_missing_wordbook: "単語帳を開けませんでした。プライベートブラウズを使っている場合は、通常のタブで開いてください。",
    destination_label: "カードの保存先",
    destination_anki: "Anki",
    destination_wordbook: "SuguAnkiの単語帳（Anki不要）",
    destination_hint: "SuguAnkiの単語帳を選ぶと、Ankiがなくてもカードの保存から復習までできます。復習の時期は、Ankiと同じFSRSで決めます。",
    tab_wordbook: "単語帳",
    wordbook_default_deck: "単語帳",
    wordbook_title: "今日の学習",
    wordbook_empty: "登録したカードを、ここから学習できます。",
    wordbook_words: "{n}語",
    wordbook_error: "単語帳のエラー: ",
    new_per_day_label: "1日に始める新しいカード（デッキごと）",
    rating_count_label: "答えの評価",
    rating_count_2: "2段階：もう一度・正解（標準）",
    rating_count_3: "3段階：もう一度・正解・簡単",
    rating_count_4: "4段階：もう一度・難しい・正解・簡単",
    rating_count_hint: "2段階でも、復習の時期は単語ごとに調整されます。忘れていたら、いつでも「もう一度」を選んでください。",
    retention_label: "目標の記憶率",
    retention_default: "90%（標準）",
    retention_hint: "復習のときに思い出せる割合の目標です。高くすると復習が増えます。次に答えたカードから反映されます。",
    backup_title: "バックアップ",
    backup_hint: "単語帳はこの端末だけに保存され、アプリを削除すると消えます。ときどきファイルに保存してください。別の端末で読み込むと、単語と学習の記録を引き継げます。同じ単語は新しいほうの記録が残ります。",
    backup_save: "保存する",
    backup_restore: "読み込む",
    toast_backup_restored: "バックアップから{n}語を読み込みました。",
    toast_backup_invalid: "このファイルは、SuguAnkiのバックアップではありません。",
    study_fresh: "新しい",
    study_learning: "学習中",
    study_review: "復習",
    study_show: "答えを見る",
    study_undo: "ひとつ戻す",
    study_edit: "カードを編集",
    study_finish: "学習を終える",
    study_done_title: "ここまでの学習が終わりました",
    study_done_today: "今日の分はすべて終わりです。",
    study_done_later: "次のカードは約{n}分後に出ます。",
    rating_again: "もう一度",
    rating_hard: "難しい",
    rating_good: "正解",
    rating_easy: "簡単",
    interval_minutes: "{n}分",
    interval_hours: "{n}時間",
    interval_days: "{n}日",
    interval_months: "{n}か月",
    interval_years: "{n}年",
    word_list_title: "単語一覧",
    word_list_search: "単語や意味で検索",
    word_list_all_decks: "すべてのデッキ",
    word_list_count_more: "{n}語（新しい{shown}語を表示しています）",
    word_list_due: "復習どき",
    word_list_delete: "削除",
    word_list_delete_deck: "このデッキを削除",
    confirm_delete_word: "「{word}」を学習の記録ごと削除しますか？",
    confirm_delete_deck: "デッキ「{name}」と、その中の{n}語を学習の記録ごと削除しますか？",
    save_changes: "変更を保存する",
    toast_changes_saved: "変更を保存しました。",
    api_key_tip_web: "キーはこの端末のブラウザ内に保存され、Googleへの送信だけに使います。",
    setup_welcome_title_web: "準備をしましょう",
    setup_install_title: "ホーム画面に追加する",
    setup_install_desc: "アプリとして使えるようになります。Safariのままだと、しばらく使わないときに単語帳が消えることがあります。",
    setup_install_1: "Safariの共有ボタン（四角から上向きの矢印が出たマーク）を押します。",
    setup_install_2: "「ホーム画面に追加」を選び、「追加」を押します。",
    setup_install_3: "ホーム画面にできたSuguAnkiのアイコンから開きます。続きはそちらで設定してください。ここで設定した内容は引き継がれません。",
    setup_install_skip: "追加せずに使う",
    landing_other_lang: "English",
    landing_title: "単語を入れるだけで、覚えやすいカードに。",
    landing_lead: "調べた単語を入れると、AIが意味・コアイメージ・語源・例文の入ったカードを作ります。できたカードは、忘れかけたころに出題されます。",
    landing_start: "ブラウザで使う",
    landing_start_ios: "ホーム画面に追加して始める",
    landing_download_android: "Android版をダウンロード",
    landing_download_windows: "Windows版をダウンロード",
    landing_card_alt: "単語カードの画面。ephemeralの意味、コアイメージ、語源、例文が並び、下に「もう一度」と「正解」のボタンがある",
    landing_scan_alt: "文章から読み取った単語の一覧。意味と難しさを見て、カードにする単語を選べる",
    landing_features_title: "できること",
    landing_create_title: "1語からカードを作る",
    landing_create_desc: "英語のほか、ドイツ語、フランス語、中国語などの単語にも使えます。できた内容は、登録する前に直せます。",
    landing_scan_title: "写真や文章からまとめて作る",
    landing_scan_desc: "教科書の写真や記事の文章から単語を読み取ります。難しさを見ながら、覚えたい単語だけを選べます。",
    landing_study_title: "そのまま復習する",
    landing_study_desc: "次にいつ出題するかは、Ankiでも使われているFSRSが単語ごとに決めます。カードの学習はオフラインでもできます。",
    landing_devices_title: "入れ方",
    landing_ios: "iPhone・iPad",
    landing_ios_1: "このページをSafariで開きます。",
    landing_ios_4: "ホーム画面にできたSuguAnkiのアイコンから開きます。",
    landing_ios_note: "LINEなどのアプリの中でこのページを見ているときは、Safariで開き直してください。",
    landing_android_desc: "APKファイルをダウンロードして開きます。カードはAnkiDroidにも登録できます。",
    landing_windows_desc: "Setupと付いた.exeファイルをダウンロードして開きます。カードはAnkiにも登録できます。",
    landing_download_page: "ダウンロードのページを開く",
    landing_before_title: "使う前に知ってほしいこと",
    landing_before_key: "カードを作るには、GoogleのGemini APIキーが必要です。無料枠があり、取り方は最初の設定ガイドで案内します。Gemini APIの利用規約では、利用できるのは18歳以上とされています。",
    landing_before_send: "入力した単語や、読み取る写真と文章は、カードを作るためにGoogleに送られます。",
    landing_before_data: "単語帳は、使っている端末の中だけに保存されます。アプリやブラウザのデータを消すとなくなるので、ときどきバックアップを保存してください。",
    landing_before_risk: "カードの内容はAIが作るため、間違っていることがあります。このアプリ自体もLLMを使って作成しています。ご利用は自己責任でお願いします。",
    landing_github: "GitHubでソースコードを見る",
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
    card_theme_label: "カードのデザイン",
    card_theme_hint: "変更すると、Ankiに登録済みのカードにも反映されます（v1.2.0以前に登録したカードを除く）。",
    reverse_cards: "逆向きのカード（意味 → 単語）も作る",
    toast_card_design_applied: "Ankiに登録済みのカードにもデザインを反映しました。",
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
    scan_text_btn: "文章を貼り付け",
    scan_text_title: "文章から単語を読み取る",
    scan_text_desc: "記事や小説などの文章、または単語リストを貼り付けてください。長い文章は、約3000文字ずつに分けて読み取ります。",
    scan_text_start: "単語を読み取る",
    scan_kind: "読み取る対象",
    scan_kind_auto: "自動",
    scan_kind_list: "単語リスト",
    scan_kind_text: "文章",
    scan_level: "難しさ",
    scan_sort: "並べ替え",
    scan_sort_page: "出てきた順",
    scan_sort_hard: "難しい順",
    scan_sort_easy: "やさしい順",
    scan_sort_word: "ABC順",
    scan_normalizing: "2/3 辞書の形にそろえています... ({i}/{n}語)",
    scan_labeling: "3/3 難しさを調べています... ({i}/{n}語)",
    scan_pending: "準備中",
    scan_resume: "続きから準備する（残り{n}語）",
    scan_level_title: "難しさの目安（CEFR）。選んだレベル以上の単語と、選択中の単語を表示します。",
    scan_level_all: "すべて",
    scan_tip: "単語帳や文章の写真、貼り付けた文章から単語を読み取ります。画像の貼り付けやドラッグもできます（画像と文章はGemini APIに送信されます）。",
    scan_tip_android: "単語帳や文章の写真、貼り付けた文章から単語を読み取ります（画像と文章はGemini APIに送信されます）。",
    scan_title: "読み取った単語",
    scan_clear: "リストを消す",
    scan_clear_confirm: "未登録のカードが{n}枚あります。リストを消しますか？",
    scan_select_all: "すべて選択",
    scan_select_marked: "印つきだけ選択",
    scan_generate: "選んだ{n}語のカードを作る（AI {n}回）",
    scan_register: "できた{n}枚をまとめて登録",
    scan_stop: "中断",
    scan_stopping: "中断しています...",
    scan_reading: "1/3 単語を読み取っています... ({i}/{n}ページ)",
    scan_reading_text: "1/3 単語を読み取っています... ({i}/{n})",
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
    setup_need_anki: "カードの保存先を選ぶ",
    setup_need_anki_desc: "作ったカードを保存して、復習する場所です。Ankiか、SuguAnkiの単語帳を選びます。",
    setup_need_gemini: "Gemini APIキーを登録する",
    setup_need_gemini_desc: "AIでカードの内容を作るための、あなた専用の鍵です。Googleアカウントで取得します。",
    setup_anki_title: "カードの保存先を選ぶ",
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
    preview_placeholder_wordbook: "Generate a card to see the preview here.",
    preview_front_tag_wordbook: "Front Preview",
    preview_back_tag_wordbook: "Back Preview",
    toast_anki_disconnected_wordbook: "The wordbook could not be opened.",
    toast_anki_error_wordbook: "Wordbook error: ",
    toast_add_success_wordbook: "Added to \"{name}\"!",
    card_theme_hint_wordbook: "Changes also apply to the cards you already added.",
    scan_checking_wordbook: "Checking which words you already have...",
    scan_registering_wordbook: "Adding... ({i}/{n})",
    scan_register_wordbook: "Add {n} finished card(s)",
    scan_clear_confirm_wordbook: "{n} card(s) have not been added yet. Clear the list?",
    scan_in_anki_wordbook: "Added before",
    toast_scan_skipped_wordbook: "You already have {n} word(s). They were deselected.",
    toast_scan_generated_wordbook: "{n} card(s) are ready. Review and add them.",
    confirm_generate_registered_wordbook: "You already have \"{word}\".\nMeaning: {meaning}\n\nCreate another card?",
    confirm_add_duplicate_wordbook: "You already have a card for \"{word}\". Add another one?",
    setup_anki_ok_wordbook: "Cards are saved in SuguAnki's wordbook",
    setup_summary_anki_missing_wordbook: "The wordbook could not be opened. If you are browsing privately, use a normal tab.",
    destination_label: "Save cards to",
    destination_anki: "Anki",
    destination_wordbook: "SuguAnki's wordbook (no Anki needed)",
    destination_hint: "With SuguAnki's wordbook, you can save and review cards without Anki. Reviews are scheduled with FSRS, as in Anki.",
    tab_wordbook: "Wordbook",
    wordbook_default_deck: "Vocabulary",
    wordbook_title: "Study Today",
    wordbook_empty: "Study the cards you add from here.",
    wordbook_words: "{n} word(s)",
    wordbook_error: "Wordbook error: ",
    new_per_day_label: "New cards per day (for each deck)",
    rating_count_label: "Answer buttons",
    rating_count_2: "2: Again, Good (default)",
    rating_count_3: "3: Again, Good, Easy",
    rating_count_4: "4: Again, Hard, Good, Easy",
    rating_count_hint: "Two buttons are enough to schedule each word individually. Whenever you forgot a word, choose \"Again\".",
    retention_label: "Desired retention",
    retention_default: "90% (default)",
    retention_hint: "How many cards you want to remember when they come up for review. A higher value means more reviews. Applies to each card from your next answer.",
    backup_title: "Backup",
    backup_hint: "The wordbook is stored on this device only and is lost if you delete the app. Save it to a file from time to time. Restore the file on another device to take your words and progress with you. If a word is in both, the more recent progress is kept.",
    backup_save: "Save",
    backup_restore: "Restore",
    toast_backup_restored: "Restored {n} word(s) from the backup.",
    toast_backup_invalid: "This file is not a SuguAnki backup.",
    study_fresh: "New",
    study_learning: "Learning",
    study_review: "Review",
    study_show: "Show Answer",
    study_undo: "Undo",
    study_edit: "Edit card",
    study_finish: "Finish",
    study_done_title: "You're done for now",
    study_done_today: "Nothing is left for today.",
    study_done_later: "The next card comes up in about {n} min.",
    rating_again: "Again",
    rating_hard: "Hard",
    rating_good: "Good",
    rating_easy: "Easy",
    interval_minutes: "{n} min",
    interval_hours: "{n} h",
    interval_days: "{n} d",
    interval_months: "{n} mo",
    interval_years: "{n} y",
    word_list_title: "Word List",
    word_list_search: "Search words and meanings",
    word_list_all_decks: "All decks",
    word_list_count_more: "{n} words (showing the newest {shown})",
    word_list_due: "Due",
    word_list_delete: "Delete",
    word_list_delete_deck: "Delete this deck",
    confirm_delete_word: "Delete \"{word}\" and its progress?",
    confirm_delete_deck: "Delete the deck \"{name}\" with {n} word(s) and their progress?",
    save_changes: "Save Changes",
    toast_changes_saved: "Changes saved.",
    api_key_tip_web: "The key is stored in the browser on this device and only sent to Google.",
    setup_welcome_title_web: "Let's get set up",
    setup_install_title: "Add to the Home Screen",
    setup_install_desc: "This turns SuguAnki into an app. In Safari itself, your wordbook may be deleted if you don't use it for a while.",
    setup_install_1: "Tap Safari's Share button (a square with an arrow pointing up).",
    setup_install_2: "Choose \"Add to Home Screen\", then tap \"Add\".",
    setup_install_3: "Open SuguAnki from its new icon and continue the setup there. Settings you make here are not carried over.",
    setup_install_skip: "Use without adding",
    landing_other_lang: "日本語",
    landing_title: "Type a word, get a card you'll remember.",
    landing_lead: "Enter a word you looked up, and AI creates a card with its meaning, core image, etymology, and an example. SuguAnki then shows it again just before you'd forget it.",
    landing_start: "Use in the browser",
    landing_start_ios: "Add to Home Screen and start",
    landing_download_android: "Download for Android",
    landing_download_windows: "Download for Windows",
    landing_card_alt: "A card for the Spanish word madrugada with its meaning, core image, etymology and example, and the buttons Again and Good below",
    landing_scan_alt: "A list of words read from a text, with meanings and difficulty, to select the words to create cards for",
    landing_features_title: "What it does",
    landing_create_title: "Create a card from one word",
    landing_create_desc: "Works with English, Spanish, German, French, Chinese, and more. You can correct a card before you save it.",
    landing_scan_title: "Create many from a photo or text",
    landing_scan_desc: "SuguAnki reads the words in a photo of a textbook or the text of an article. Check their difficulty and pick the ones you want to learn.",
    landing_study_title: "Review right away",
    landing_study_desc: "FSRS, the algorithm also used by Anki, decides for each word when you'll see it again. Studying works offline too.",
    landing_devices_title: "How to get it",
    landing_ios: "iPhone and iPad",
    landing_ios_1: "Open this page in Safari.",
    landing_ios_4: "Open SuguAnki from its new icon on the Home Screen.",
    landing_ios_note: "If you are viewing this page inside another app, such as a messenger, open it in Safari first.",
    landing_android_desc: "Download the APK file and open it. Cards can also be saved to AnkiDroid.",
    landing_windows_desc: "Download the .exe file with \"Setup\" in its name and open it. Cards can also be saved to Anki.",
    landing_download_page: "Open the download page",
    landing_before_title: "Before you start",
    landing_before_key: "Creating cards requires a Gemini API key from Google. There is a free tier, and the setup guide shows you how to get a key. The Gemini API terms require users to be 18 or older.",
    landing_before_send: "The words you enter, and the photos and texts you have read, are sent to Google to create the cards.",
    landing_before_data: "Your wordbook is stored only on the device you use. It is lost if you delete the app or the browser's data, so save a backup from time to time.",
    landing_before_risk: "The cards are written by AI and can contain mistakes. The app itself was also made with LLMs. Use it at your own risk.",
    landing_github: "View the source code on GitHub",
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
    card_theme_label: "Card Design",
    card_theme_hint: "Changes also apply to cards already in Anki, except those added with v1.2.0 or earlier.",
    reverse_cards: "Also create a reverse card (meaning → word)",
    toast_card_design_applied: "The design was applied to the cards in Anki, too.",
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
    scan_text_btn: "Paste Text",
    scan_text_title: "Read Words from a Text",
    scan_text_desc: "Paste a text such as an article or a story, or a word list. Long texts are read in parts of about 3,000 characters.",
    scan_text_start: "Read Words",
    scan_kind: "What to read",
    scan_kind_auto: "Automatic",
    scan_kind_list: "Word list",
    scan_kind_text: "Text",
    scan_level: "Difficulty",
    scan_sort: "Sort by",
    scan_sort_page: "Original order",
    scan_sort_hard: "Hardest first",
    scan_sort_easy: "Easiest first",
    scan_sort_word: "A to Z",
    scan_normalizing: "2/3 Finding dictionary forms... ({i}/{n} words)",
    scan_labeling: "3/3 Rating difficulty... ({i}/{n} words)",
    scan_pending: "Preparing",
    scan_resume: "Continue preparing ({n} word(s) left)",
    scan_level_title: "Estimated difficulty (CEFR). Shows the words at this level and above, and the selected ones.",
    scan_level_all: "All",
    scan_tip: "Reads words from a photo of a vocabulary book or a text, or from text you paste. You can also paste or drop an image (images and texts are sent to the Gemini API).",
    scan_tip_android: "Reads words from a photo of a vocabulary book or a text, or from text you paste (images and texts are sent to the Gemini API).",
    scan_title: "Words Found",
    scan_clear: "Clear List",
    scan_clear_confirm: "{n} card(s) have not been added to Anki yet. Clear the list?",
    scan_select_all: "Select all",
    scan_select_marked: "Marked only",
    scan_generate: "Create cards for {n} word(s) (AI: {n} request(s))",
    scan_register: "Add {n} finished card(s) to Anki",
    scan_stop: "Stop",
    scan_stopping: "Stopping...",
    scan_reading: "1/3 Reading words... (page {i}/{n})",
    scan_reading_text: "1/3 Reading words... (part {i}/{n})",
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
    setup_need_anki: "Choose where to save cards",
    setup_need_anki_desc: "Where your cards are stored and reviewed: Anki, or SuguAnki's own wordbook.",
    setup_need_gemini: "Add a Gemini API key",
    setup_need_gemini_desc: "Your personal key for creating card content with AI. You get it with a Google account.",
    setup_anki_title: "Choose where to save cards",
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
    ankiConnected: false, // or SuguAnki's own wordbook is ready, if cards are saved there
    geminiConfigured: false,
    decks: [],
    currentData: null, // Holds the generated/modified word details
    generating: false,
    registering: false,
    scanUi: null, // Page scan panel (scan.js)
    setupUi: null, // Setup guide (setup.js)
    landing: null, // Introduction of the web version (landing.js)
    ankiError: null, // Why Anki is not connected
    ankiInstalled: undefined, // Android: whether AnkiDroid is installed
    ankiPermission: false, // Android: whether access to AnkiDroid is allowed
    editing: null, // { id, data }: a word from the wordbook that is open in the field editor
    studyUi: null, // Wordbook screens (study.js)
    recentCards: JSON.parse(localStorage.getItem('suguanki_recent') || '[]'),
    appLang: localStorage.getItem('suguanki_app_lang') || 'ja',
  };

  // Native platform detection
  const isAndroidApp = window.Capacitor && window.Capacitor.isNativePlatform();
  // The desktop app has a local backend. Without one, this is the web version (iPhone, iPad).
  const isWebApp = !isAndroidApp && !['localhost', '127.0.0.1'].includes(window.location.hostname);
  const hasBackend = !isAndroidApp && !isWebApp;
  if (isWebApp && !localStorage.getItem('suguanki_app_lang') && !/^ja\b/i.test(navigator.language)) state.appLang = 'en';

  // Where cards are saved: in Anki or in SuguAnki's own wordbook (wordbook.js).
  // A website can't reach Anki.
  const DESTINATION_KEY = 'suguanki_destination';
  const usesWordbook = () => isWebApp || localStorage.getItem(DESTINATION_KEY) === 'wordbook';

  // The text for the current destination, see "_wordbook" in the translations
  function getText(key, lang = state.appLang) {
    return (usesWordbook() && translations[lang][`${key}_wordbook`]) || translations[lang][key];
  }

  const { escapeHtml } = SuguAnkiCard;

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
  const reverseCardsCb = document.getElementById('reverse-cards-cb');
  const destinationSelect = document.getElementById('destination-select');
  const destinationButtons = document.querySelectorAll('#destination-toggle button');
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
    cardThemeSelect.addEventListener('change', async () => {
      localStorage.setItem('suguanki_card_theme', cardThemeSelect.value);
      localStorage.setItem('suguanki_card_theme_pending', '1');
      if (state.currentData) {
        updatePreview(state.currentData);
      }
      if (await applyCardDesign()) showToast(t('toast_card_design_applied'), 'success');
    });
  }

  reverseCardsCb.checked = localStorage.getItem('suguanki_reverse_cards') === 'true';
  reverseCardsCb.addEventListener('change', () => {
    localStorage.setItem('suguanki_reverse_cards', reverseCardsCb.checked);
  });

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
      const text = getText(key, lang);
      if (text) {
        // If it's the tip, we might want to preserve <code> tags, so use innerHTML
        if (key === 'api_key_tip' || key === 'edit_tip' || key === 'new_deck_desc') {
          el.innerHTML = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // Without the backend, the key is not kept in a .env file
    if (!hasBackend) {
      document.querySelector('[data-i18n="api_key_tip"]').textContent = translations[lang][isAndroidApp ? 'api_key_tip_android' : 'api_key_tip_web'];
    }
    if (isWebApp) document.querySelector('[data-i18n="setup_welcome_title"]').textContent = translations[lang].setup_welcome_title_web;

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
    renderRegisterButton();
    if (state.scanUi) state.scanUi.render();
    if (state.setupUi) state.setupUi.render();
    if (state.landing) state.landing.render();
    if (state.studyUi) state.studyUi.render();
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
            noteType: params.note.modelName,
            fields: params.note.fields
          });
          return result;
        } else if (action === 'findNotes') {
          return (await AnkiDroid.findNotes({ query: params.query })).notes;
        } else if (action === 'modelNames') {
          return (await AnkiDroid.getNoteTypes()).noteTypes;
        } else if (action === 'createModel') {
          return await AnkiDroid.createNoteType({
            name: params.modelName,
            fields: params.inOrderFields,
            css: params.css,
            templates: params.cardTemplates
          });
        } else if (action === 'updateModelStyling') {
          return await AnkiDroid.updateNoteTypeCss(params.model);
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

  // The fields ({ name: HTML }) of each note matching a search (see find in registered.js)
  async function searchNotes(query, wordPattern) {
    if (usesWordbook()) {
      return (await SuguAnkiWordbook.getNotes()).map(note => SuguAnkiCard.toFields(note.data)).filter(fields => wordPattern.test(fields.Word));
    }
    const result = await callAnkiConnect('findNotes', { query });
    if (isAndroidApp || result.length === 0) return result;
    const notes = await callAnkiConnect('notesInfo', { notes: result });
    return notes.map(note => Object.fromEntries(Object.entries(note.fields).map(([name, { value }]) => [name, value])));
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
      if (!hasBackend) {
        // Android and web: Check localStorage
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
      if (isAndroidApp && !usesWordbook()) {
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
      const decks = usesWordbook() ? await getWordbookDecks() : await callAnkiConnect('deckNames');
      state.ankiConnected = true;
      state.ankiError = null;
      state.decks = decks;
      updateAnkiStatusUI(true);
      populateDecks(state.decks);
      applyCardDesign(); // if it was changed while Anki was closed
    } catch (error) {
      console.error('Status check failed:', error);
      state.ankiConnected = false;
      state.ankiError = error.message;
      updateAnkiStatusUI(false, error.message);
      disableAnkiControls();
      if (!silent) {
        showToast(getText('toast_anki_error') + error.message, 'error');
      }
    }
  }

  // There is always a deck to add cards to
  async function getWordbookDecks() {
    const decks = await SuguAnkiWordbook.getDecks();
    if (decks.length > 0) return decks;
    const name = translations[state.appLang].wordbook_default_deck;
    await SuguAnkiWordbook.createDeck(name);
    return [name];
  }

  // --- Destination of new cards ---
  function renderDestination() {
    destinationSelect.value = usesWordbook() ? 'wordbook' : 'anki';
    // Cards that are being created or registered belong to the current destination
    destinationSelect.disabled = !!(state.generating || state.registering || (state.scanUi && state.scanUi.isBusy()));
    destinationButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.destination === destinationSelect.value));
      button.disabled = destinationSelect.disabled;
    });
    document.getElementById('wordbook-settings-tab-btn').classList.toggle('hide', !usesWordbook());
  }

  destinationButtons.forEach(button => button.addEventListener('click', () => {
    if (button.dataset.destination === destinationSelect.value) return;
    destinationSelect.value = button.dataset.destination;
    destinationSelect.dispatchEvent(new Event('change'));
  }));

  destinationSelect.addEventListener('change', async () => {
    localStorage.setItem(DESTINATION_KEY, destinationSelect.value);
    state.ankiConnected = false;
    if (state.editing) clearCard(); // can't be saved to Anki
    // Whether a word is registered was only checked for the previous destination
    if (state.currentData) state.currentData.allowDuplicate = false;
    state.scanUi.forgetRegistered();
    renderDestination();
    disableAnkiControls(translations[state.appLang].loading);
    applyLanguage(state.appLang);
    await statusCheckPromise; // was about the previous destination
    await checkSystemStatus({ silent: state.setupUi.isOpen() }); // the guide shows errors itself
    state.setupUi.render();
  });

  // Throws if Gemini doesn't accept the key
  async function checkGeminiKey(key) {
    if (!hasBackend) {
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
    if (!hasBackend) {
      // Android and web: Save to localStorage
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

  // The selected deck is remembered for Anki and the wordbook separately
  const getDeckKey = () => (usesWordbook() ? 'suguanki_selected_wordbook_deck' : 'suguanki_selected_deck');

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
    const savedDeck = localStorage.getItem(getDeckKey());
    if (savedDeck && decks.includes(savedDeck)) {
      deckSelect.value = savedDeck;
    } else {
      // Find Default deck if available, else first
      const defaultOpt = decks.find(d => d.toLowerCase() === 'default') || decks[0];
      deckSelect.value = defaultOpt;
    }
  }

  deckSelect.addEventListener('change', () => {
    localStorage.setItem(getDeckKey(), deckSelect.value);
  });

  // Create New Deck Modal events
  newDeckBtn.addEventListener('click', () => {
    if (!state.ankiConnected) {
      showToast(getText('toast_anki_disconnected'), 'error');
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
      if (usesWordbook()) await SuguAnkiWordbook.createDeck(deckName);
      else await callAnkiConnect('createDeck', { deck: deckName });
      showToast(translations[state.appLang].toast_deck_created.replace('{name}', deckName), 'success');
      
      // Refresh decks list (createDeck also succeeds for an existing deck)
      if (!state.decks.includes(deckName)) {
        state.decks.push(deckName);
      }
      populateDecks(state.decks);
      deckSelect.value = deckName;
      localStorage.setItem(getDeckKey(), deckName);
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
    return getText(key).replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
  }

  function getCustomFieldsList(sourceLang) {
    if (!generateCustomFieldsCb.checked) return [];
    const value = getCustomFieldsConfig()[sourceLang] || '';
    return value.split(',').map(s => s.trim()).filter(s => s);
  }

  // Calls Gemini through the local backend on desktop, or directly on Android and the web.
  // action: 'generate' | 'scan' (same names as in gemini.js)
  async function callGemini(action, params) {
    const request = { model: modelSelect.value, ...params };
    if (!hasBackend) {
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
    renderDestination();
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

      // A card stays in the languages it was generated for, even if the language
      // selectors are changed afterwards
      Object.assign(parsedData, { sourceLang, targetLang });
      parsedData.allowDuplicate = !!registered; // already confirmed above
      state.currentData = parsedData;
      showToast(translations[state.appLang].toast_gen_complete, 'success');
    } catch (error) {
      showGeminiError(error);
    } finally {
      state.generating = false;
      renderDestination();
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
    renderRegisterButton();
    previewPlaceholder.classList.add('hide');
    previewContent.classList.remove('hide');
    state.scanUi.render(); // highlights the opened card
    scrollToPreview();
  }

  // Opens a word from the wordbook in the field editor
  function editNote(note) {
    if (state.generating || state.registering) return;
    state.editing = { id: note.id, data: structuredClone(note.data) };
    showCard(state.editing.data);
    document.querySelector('.tab-btn[data-tab="fields-view"]').click();
    previewContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function isEditing() {
    return !!state.editing && state.editing.data === state.currentData;
  }

  function renderRegisterButton() {
    addToAnkiBtn.querySelector('span').textContent = t(isEditing() ? 'save_changes' : 'register_btn');
  }

  function clearCard() {
    state.editing = null;
    previewPlaceholder.classList.remove('hide');
    previewContent.classList.add('hide');
    state.currentData = null;
    renderRegisterButton();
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
    [fieldBaseForm, fieldExampleEn].forEach(field => { field.lang = SuguAnkiCard.toLangAttribute(data.sourceLang); });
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
    const { front, back } = SuguAnkiCard.preview(data, cardThemeSelect.value);
    previewFrontWord.innerHTML = front;
    previewBackHtmlRender.innerHTML = back;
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
      showToast(getText('toast_anki_disconnected'), 'error');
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
    renderDestination();
  }

  function isDuplicateError(error) {
    return /duplicate/i.test(error.message);
  }

  // Creates the note type for a language if Anki doesn't have it yet, and returns its name
  async function ensureNoteType(sourceLang) {
    const modelName = SuguAnkiCard.noteTypeName(sourceLang);
    if (!(await callAnkiConnect('modelNames')).includes(modelName)) {
      await callAnkiConnect('createModel', {
        modelName,
        inOrderFields: SuguAnkiCard.FIELDS,
        css: SuguAnkiCard.getCss(cardThemeSelect.value, sourceLang),
        isCloze: false,
        cardTemplates: SuguAnkiCard.TEMPLATES
      });
    }
    return modelName;
  }

  // Brings the chosen design to all cards in Anki. Only done after the user changed it here:
  // the note types may have been edited in Anki, or styled by another device.
  // Resolves to true if there were cards to change.
  let designUpdate = Promise.resolve();
  function applyCardDesign() {
    designUpdate = designUpdate.then(async () => {
      // The wordbook always shows cards in the current design
      if (usesWordbook()) return false;
      if (!state.ankiConnected || !localStorage.getItem('suguanki_card_theme_pending')) return false;
      try {
        const existing = await callAnkiConnect('modelNames');
        const ours = Array.from(sourceLangSelect.options, option => option.value)
          .filter(lang => existing.includes(SuguAnkiCard.noteTypeName(lang)));
        for (const lang of ours) {
          const css = SuguAnkiCard.getCss(cardThemeSelect.value, lang);
          await callAnkiConnect('updateModelStyling', { model: { name: SuguAnkiCard.noteTypeName(lang), css } });
        }
        localStorage.removeItem('suguanki_card_theme_pending');
        return ours.length > 0;
      } catch (error) {
        console.warn('Failed to update the card design, will retry with the next connection:', error);
        return false;
      }
    });
    return designUpdate;
  }

  // Add one card to Anki or the wordbook, and to the recent list.
  // Fails with a duplicate error if the card exists, unless data.allowDuplicate is set.
  async function registerCard(data, deckName) {
    const { baseForm, meaning, sourceLang } = data;
    if (!data.allowDuplicate) {
      // Anki itself only compares the first field, so "der See" and "die See" would be the same
      const cards = (await SuguAnkiRegistered.find(searchNotes, [baseForm], sourceLang)).get(baseForm) || [];
      if (cards.some(card => card.word === baseForm.trim() && card.article === (data.article || '').trim())) {
        throw new Error('duplicate');
      }
    }

    if (usesWordbook()) {
      await SuguAnkiWordbook.addNote({ deck: deckName, data, reverse: reverseCardsCb.checked });
      saveToRecent(baseForm, meaning, deckName);
      return { cardGenerated: true };
    }

    const res = await callAnkiConnect('addNote', {
      note: {
        deckName,
        modelName: await ensureNoteType(sourceLang),
        fields: SuguAnkiCard.toFields(data, { reverse: reverseCardsCb.checked }),
        options: { allowDuplicate: true }, // checked above
        tags: ['SuguAnki']
      }
    });

    saveToRecent(baseForm, meaning, deckName);
    return { cardGenerated: !(res && res.cardsGenerated === 0) };
  }

  async function saveEditedNote() {
    const { id, data } = state.editing;
    setRegistering(true);
    try {
      await SuguAnkiWordbook.updateNote(id, data);
      showToast(t('toast_changes_saved'), 'success');
      if (state.currentData === data) clearCard();
    } catch (error) {
      showToast(t('wordbook_error') + error.message, 'error');
    } finally {
      setRegistering(false);
    }
  }

  // Register to Anki or the wordbook
  addToAnkiBtn.addEventListener('click', async () => {
    if (!state.currentData || state.generating) return;
    if (isEditing()) {
      saveEditedNote();
      return;
    }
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
        showToast(t('toast_add_success', { name: deckName }), 'success');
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
    ankiStatusBadge.classList.toggle('hide', usesWordbook());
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

  function disableAnkiControls(text = translations[state.appLang].status_disconnected) {
    deckSelect.innerHTML = `<option value="" disabled selected>${text}</option>`;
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
  const CURRENT_APP_VERSION = "v1.4.0"; // Update this when releasing a new version
  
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
    isWebApp,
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
    setRegistering,
    renderDestination
  });

  // Screens of SuguAnki's own wordbook
  state.studyUi = SuguAnkiStudy.init({
    state,
    isAndroidApp,
    t,
    usesWordbook,
    getCardTheme: () => cardThemeSelect.value,
    showToast,
    editNote,
    reloadDecks: () => checkSystemStatus({ silent: true })
  });

  // Setup guide
  state.setupUi = SuguAnkiSetup.init({
    state,
    isAndroidApp,
    isWebApp,
    usesWordbook,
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

  // Introduction of the web version
  state.landing = SuguAnkiLanding.init({
    state,
    t,
    setAppLang(lang) {
      appLangSelect.value = lang;
      appLangSelect.dispatchEvent(new Event('change'));
    },
    onStart: step => state.setupUi.open(step)
  });

  renderDestination();
  if (isWebApp) {
    document.getElementById('destination-setting').classList.add('hide');
    document.getElementById('destination-toggle').classList.add('hide');
    document.getElementById('prerelease-setting').classList.add('hide'); // always the released version
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(error => console.warn('Offline use is not available:', error));
    }
  }

  // First start: open the setup guide unless an older version is already set up
  async function checkStatusOnStart() {
    if (!state.setupUi.isFirstRun()) {
      checkSystemStatus();
      return;
    }
    if (isWebApp && state.landing.shouldOpen()) {
      state.landing.open(); // leads to the setup guide
      checkSystemStatus({ silent: true });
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
