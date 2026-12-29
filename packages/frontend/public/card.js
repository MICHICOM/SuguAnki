// The structure and design of SuguAnki's cards in Anki. Used by app.js and registered.js.
//
// Each word is a note with one Anki field per item. Templates and CSS belong to the note
// type, so the design of cards that were added before can still be changed.
window.SuguAnkiCard = (() => {
  // In Anki, adding fields or templates to an existing note type forces a full sync, so
  // think twice before changing these. The first field must be the word.
  const FIELDS = [
    'Word', 'Article', 'Gender', 'Pronunciation', 'PartOfSpeech', 'Meaning', 'CoreImage', 'Etymology',
    'Inflection', 'Example', 'ExampleTranslation',
    'Extra', // the user's custom items, as HTML sections
    'Language', // of the word
    'ExplanationLanguage', // selects the labels, see getCss
    'Reverse' // a second card (meaning -> word) is created if this isn't empty
  ];

  // One note type per language, so that Anki can treat languages differently (e.g. voices)
  const noteTypeName = sourceLang => (sourceLang && sourceLang !== 'Auto-detect' ? `SuguAnki ${sourceLang}` : 'SuguAnki');

  const LABELS = {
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

  // For text whose font depends on its language, see ":lang" in style.css
  const toLangAttribute = language => (language === 'Chinese' ? 'zh' : '');

  // --- Templates (Anki syntax) ---
  const WORD = `{{#Article}}<span class="anki-article gender-{{Gender}}">{{Article}}</span>{{/Article}}
  <span class="anki-word-text">{{Word}}</span>`;

  const section = (field, label, valueClass) => `{{#${field}}}
  <div class="anki-section">
    <div class="anki-label label-${label}"></div>
    <div class="anki-value ${valueClass}">{{${field}}}</div>
  </div>
  {{/${field}}}`;

  const FRONT = `<div class="anki-front-container">
  ${WORD}
</div>`;

  const BACK = `<div class="anki-card-container" data-lang="{{ExplanationLanguage}}">
  <h2 class="anki-word-header">
  ${WORD}
  {{#Pronunciation}}<span class="anki-pronunciation">/{{Pronunciation}}/</span>{{/Pronunciation}}
  {{#PartOfSpeech}}<span class="anki-pos">{{PartOfSpeech}}</span>{{/PartOfSpeech}}
  </h2>
  ${section('Meaning', 'meaning', 'meaning')}
  {{Extra}}
  ${section('CoreImage', 'coreImage', 'core-image')}
  ${section('Etymology', 'etymology', 'etymology')}
  ${section('Inflection', 'inflectionTable', 'inflection-table')}
  {{#Example}}
  <div class="anki-section">
    <div class="anki-label label-example"></div>
    <div class="anki-value example-en">{{Example}}</div>
    <div class="anki-value example-ja">{{ExampleTranslation}}</div>
  </div>
  {{/Example}}
</div>`;

  const REVERSE_FRONT = `{{#Reverse}}
<div class="anki-front-container anki-reverse">
  {{Meaning}}
  {{#PartOfSpeech}}<span class="anki-pos">{{PartOfSpeech}}</span>{{/PartOfSpeech}}
</div>
{{/Reverse}}`;

  const withQuestion = back => `{{FrontSide}}\n\n<hr id=answer>\n\n${back}`;

  const TEMPLATES = [
    { Name: 'Word → Meaning', Front: FRONT, Back: withQuestion(BACK) },
    { Name: 'Meaning → Word', Front: REVERSE_FRONT, Back: withQuestion(BACK) }
  ];

  // --- Design ---
  // "SuguAnki Japanese" is the app's font (see style.css). In Anki, the same typeface is used
  // if it is installed. Both only have Japanese characters.
  const JAPANESE_FONT = [['Corporate Logo Medium  ver3', 'Corporate-Logo-Medium-ver3', '100 500'], ['Corporate Logo Bold ver3', 'Corporate-Logo-Bold-ver3', '600 900']].map(([name, postScriptName, weight]) => `@font-face {
  font-family: "SuguAnki Corporate Logo";
  src: local("${name}"), local("${postScriptName}");
  font-weight: ${weight};
  unicode-range: U+3000-30FF, U+31F0-31FF, U+3400-4DBF, U+4E00-9FFF, U+F900-FAFF, U+FF00-FFEF;
}`).join('\n');
  const OTHER_FONTS = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
  const FONTS = `"SuguAnki Japanese", "SuguAnki Corporate Logo", ${OTHER_FONTS}`;

  // sourceLang: the language of the words, see noteTypeName
  function getCss(theme, sourceLang) {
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

    // The labels are part of the design, not of the notes
    const labelCss = Object.entries(LABELS).flatMap(([lang, labels]) => Object.entries(labels).map(([name, text]) =>
      `${lang === 'English' ? '' : `[data-lang="${lang}"] `}.label-${name}::before { content: "${text}"; }`));

    // Japanese fonts lack many simplified Chinese characters
    const wordFonts = { Chinese: OTHER_FONTS, Japanese: FONTS }[sourceLang];
    const chineseCss = `[data-lang="Chinese"] { font-family: ${OTHER_FONTS}; }${wordFonts ? `
.anki-word-text, .example-en { font-family: ${wordFonts}; }` : ''}`;

    return `${JAPANESE_FONT}
.card {
  font-family: arial;
  font-size: 20px;
  text-align: center;
}
.anki-card-container, .anki-card-container *,
.anki-front-container, .anki-front-container * {
  box-sizing: border-box;
}
.anki-front-container {
  font-family: ${FONTS};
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
  font-family: ${FONTS};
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
.anki-front-container.anki-reverse {
  font-size: 1.5rem;
}
${chineseCss}
${labelCss.join('\n')}
`;
  }

  // --- Notes ---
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

  // data: a card as generated by Gemini (see gemini.js) and edited by the user
  function toFields(data, { reverse = false } = {}) {
    const text = value => escapeHtml((value || '').trim());
    const multiline = value => escapeHtml((value || '').trim(), true);
    const example = data.exampleSentence || {};
    const extra = (Array.isArray(data.customFields) ? data.customFields : [])
      .filter(({ value }) => value && value.trim())
      .map(({ fieldName, value }) => `<div class="anki-section"><div class="anki-label">${text(fieldName)}</div><div class="anki-value">${text(value)}</div></div>`);
    return {
      Word: text(data.baseForm),
      Article: text(data.article),
      Gender: ['masculine', 'feminine', 'neuter'].includes(data.gender) ? data.gender : '',
      Pronunciation: text(data.pronunciation),
      PartOfSpeech: text(data.partOfSpeech),
      Meaning: text(data.meaning),
      CoreImage: multiline(data.coreImage),
      Etymology: multiline(data.etymology),
      Inflection: DOMPurify.sanitize((data.inflectionTable || '').trim()),
      Example: text(example.original),
      ExampleTranslation: text(example.translation),
      Extra: extra.join(''),
      Language: text(data.sourceLang),
      ExplanationLanguage: text(data.targetLang),
      Reverse: reverse ? '1' : ''
    };
  }

  // Fills in a template like Anki does, for the preview
  function render(template, fields) {
    const resolve = part => part.replace(/{{#(\w+)}}([^]*?){{\/\1}}/g, (match, name, content) => (fields[name] ? resolve(content) : ''));
    return resolve(template).replace(/{{(\w+)}}/g, (match, name) => fields[name] || '');
  }

  function preview(data, theme) {
    const fields = toFields(data);
    const style = `<style>${getCss(theme, data.sourceLang)}</style>`;
    return { front: style + render(FRONT, fields), back: style + render(BACK, fields) };
  }

  // Both sides of a card as Anki would show them. ord: index in TEMPLATES
  function renderCard(data, ord, theme) {
    const fields = toFields(data, { reverse: true });
    const style = `<style>${getCss(theme, data.sourceLang)}</style>`;
    const front = render(TEMPLATES[ord].Front, fields);
    return { front: style + front, back: style + render(TEMPLATES[ord].Back, { ...fields, FrontSide: front }) };
  }

  return { FIELDS, TEMPLATES, noteTypeName, toLangAttribute, getCss, toFields, preview, renderCard, escapeHtml };
})();
