// Finds words that already have a SuguAnki card in Anki. Used by app.js.
window.SuguAnkiRegistered = (() => {
  // Cards keep the article apart from the word, but people type and books print
  // them together ("der Tisch", "to go"). Cards may also lack the reflexive "sich".
  const ARTICLES = {
    English: /^(?:the|an?|to)\s+/i,
    German: /^(?:der|die|das|sich)\s+/i,
    French: /^(?:(?:les?|la|une?)\s+|l['’]\s*)/i,
    Spanish: /^(?:el|l[ao]s?|un|una)\s+/i,
    Italian: /^(?:(?:il|lo|la|i|gli|le|un|uno|una)\s+|(?:l|un)['’]\s*)/i,
    Portuguese: /^(?:os?|as?|um|uma)\s+/i,
    Dutch: /^(?:de|het|een)\s+/i
  };

  // Books print placeholders with a word ("look forward to ~")
  const clean = word => word.normalize('NFC').replace(/[~～〜…]|\.{3}/g, ' ').replace(/\s+/g, ' ').trim();
  const normalize = word => clean(word).replace(/[‘’]/g, "'").toLowerCase();

  function variants(word, sourceLang) {
    const full = clean(word);
    const bare = ARTICLES[sourceLang] ? full.replace(ARTICLES[sourceLang], '') : full;
    return bare && bare !== full ? [full, bare] : [full];
  }

  // Finds words added before. "go" and "to go" are the same word, but "der See" and
  // "die See" are different ones.
  function createWordIndex(sourceLang) {
    const words = new Map(); // as given
    const bareWords = new Map(); // without the article
    // German: "das Leben" is not "leben"
    const toKey = word => (sourceLang === 'German' ? clean(word).replace(/[‘’]/g, "'") : normalize(word));
    const toKeys = word => {
      const [full, bare = full] = variants(word, sourceLang).map(toKey);
      return [full, bare];
    };
    return {
      get(word) {
        const [full, bare] = toKeys(word);
        return words.get(full) || words.get(bare) || (full === bare ? bareWords.get(full) : undefined);
      },
      add(word, value) {
        const [full, bare] = toKeys(word);
        words.set(full, value);
        bareWords.set(bare, value);
      }
    };
  }

  // Regular expression for a word in the card HTML
  const toPattern = word => word
    .replace(/[\\.+*?()|[\]{}^$]/g, '\\$&')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/["'‘’]/g, '[^<]{1,6}') // Anki's editor may rewrite how quotes are encoded
    .replace(/ /g, '(?: |&nbsp;)');

  // Search in Anki's browser syntax for the word element of the card HTML (see
  // generateFrontHtml in app.js). One expression for all words makes Anki read its notes
  // only once, so the number of words hardly matters. Matches are verified in parseNote.
  const searchQuery = words => `"re:anki-word-text\\">(?:${words.map(toPattern).join('|')})</span>"`;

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
    const wanted = new Set(words.flatMap(word => variants(word, sourceLang)).filter(word => word));
    if (wanted.size === 0) return found;

    const cardsByWord = new Map();
    (await searchNotes(searchQuery([...wanted]))).map(parseNote).filter(card => card.word).forEach(card => {
      const key = normalize(card.word);
      cardsByWord.set(key, [...(cardsByWord.get(key) || []), card]);
    });
    words.forEach(word => {
      const keys = new Set(variants(word, sourceLang).map(normalize));
      const matches = [...keys].flatMap(key => cardsByWord.get(key) || []);
      if (matches.length > 0) found.set(word, matches);
    });
    return found;
  }

  return { find, createWordIndex };
})();
