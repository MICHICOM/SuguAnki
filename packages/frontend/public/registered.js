// Finds words that already have a SuguAnki card in Anki. Used by app.js.
window.SuguAnkiRegistered = (() => {
  // Cards keep the article apart from the word, but people type and books print
  // them together ("der Tisch", "to go")
  const ARTICLES = {
    English: /^(?:the|an?|to)\s+/i,
    German: /^(?:der|die|das)\s+/i,
    French: /^(?:(?:les?|la|une?)\s+|l['’]\s*)/i,
    Spanish: /^(?:el|l[ao]s?|un|una)\s+/i,
    Italian: /^(?:(?:il|lo|la|i|gli|le|un|uno|una)\s+|(?:l|un)['’]\s*)/i,
    Portuguese: /^(?:os?|as?|um|uma)\s+/i,
    Dutch: /^(?:de|het|een)\s+/i
  };

  const normalize = word => word.normalize('NFC').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();

  function variants(word, sourceLang) {
    const full = word.normalize('NFC').replace(/\s+/g, ' ').trim();
    const bare = ARTICLES[sourceLang] ? full.replace(ARTICLES[sourceLang], '') : full;
    return bare && bare !== full ? [full, bare] : [full];
  }

  // Search term in Anki's browser syntax for the word element of the card HTML
  // (see generateFrontHtml in app.js). Matches are verified in parseNote.
  function searchTerm(word) {
    const text = word
      .replace(/[\\"*_:]/g, char => (char === '"' ? '*' : `\\${char}`))
      .replace(/['‘’]/g, '*') // Anki's editor may rewrite how quotes are encoded
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `"*anki-word-text\\">${text}</span>*"`;
  }

  function parseNote(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const text = selector => {
      const el = doc.querySelector(selector);
      return el ? el.textContent.trim() : '';
    };
    return { word: text('.anki-word-text'), article: text('.anki-article'), meaning: text('.anki-value.meaning') };
  }

  // searchNotes(query) resolves to the HTML of all fields of each matching note.
  // Resolves to a Map from each registered word to its cards: [{ word, article, meaning }]
  async function find(searchNotes, words, sourceLang) {
    const found = new Map();
    const terms = new Set(words.filter(word => word.trim()).flatMap(word => variants(word, sourceLang)).map(searchTerm));
    if (terms.size === 0) return found;

    const cards = (await searchNotes([...terms].join(' OR '))).map(parseNote);
    words.forEach(word => {
      const wanted = variants(word, sourceLang).map(normalize);
      const matches = cards.filter(card => card.word && wanted.includes(normalize(card.word)));
      if (matches.length > 0) found.set(word, matches);
    });
    return found;
  }

  return { find };
})();
