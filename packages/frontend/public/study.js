// The screens of SuguAnki's own wordbook: today's decks, the review session, the word list
// and backups. Used by app.js. Storage and scheduling are in wordbook.js.
window.SuguAnkiStudy = (() => {
  const RETENTION_KEY = 'suguanki_retention';
  const NEW_PER_DAY_KEY = 'suguanki_new_per_day';
  const RATING_COUNT_KEY = 'suguanki_rating_count';
  const MAX_LISTED_WORDS = 200;
  const MAX_ANSWER_MS = 60 * 1000; // longer times mean that the user was away
  const { Rating, State } = SuguAnkiWordbook;
  // The answer buttons for each setting. "Hard" is only among all four: it means that the
  // word was remembered, and using it for forgotten words makes the intervals too long.
  const RATINGS = {
    2: [Rating.Again, Rating.Good],
    3: [Rating.Again, Rating.Good, Rating.Easy],
    4: [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy]
  };

  function init(app) {
    const { state, t } = app;
    const $ = id => document.getElementById(id);
    const panel = $('wordbook-panel');
    const studyModal = $('study-modal');
    const listModal = $('word-list-modal');
    const retentionSelect = $('retention-select');
    const newPerDayInput = $('new-per-day-input');
    const ratingCountSelect = $('rating-count-select');

    function element(tag, className, text) {
      const el = document.createElement(tag);
      el.className = className;
      if (text !== undefined) el.textContent = text;
      return el;
    }

    // --- Settings ---
    const getRetention = () => Number(retentionSelect.value);
    const getNewPerDay = () => {
      const value = parseInt(newPerDayInput.value, 10);
      return value >= 0 ? value : 20;
    };
    retentionSelect.value = localStorage.getItem(RETENTION_KEY) || '0.9';
    if (!retentionSelect.value) retentionSelect.value = '0.9';
    retentionSelect.addEventListener('change', () => localStorage.setItem(RETENTION_KEY, retentionSelect.value));
    const getRatings = () => RATINGS[ratingCountSelect.value];
    const savedRatingCount = localStorage.getItem(RATING_COUNT_KEY);
    ratingCountSelect.value = savedRatingCount in RATINGS ? savedRatingCount : '2';
    ratingCountSelect.addEventListener('change', () => localStorage.setItem(RATING_COUNT_KEY, ratingCountSelect.value));
    newPerDayInput.value = localStorage.getItem(NEW_PER_DAY_KEY) || '20';
    newPerDayInput.addEventListener('change', () => {
      newPerDayInput.value = getNewPerDay();
      localStorage.setItem(NEW_PER_DAY_KEY, newPerDayInput.value);
      renderPanel();
    });

    const getQueue = (notes, deck) => SuguAnkiWordbook.buildQueue(notes, { deck, newPerDay: getNewPerDay() });

    // --- Today's decks ---
    let panelRun = 0;
    async function renderPanel() {
      const currentRun = ++panelRun;
      panel.classList.toggle('hide', !app.usesWordbook());
      panel.parentElement.classList.toggle('with-wordbook', app.usesWordbook());
      if (!app.usesWordbook()) return;
      let decks;
      let notes;
      try {
        [decks, notes] = await Promise.all([SuguAnkiWordbook.getDecks(), SuguAnkiWordbook.getNotes()]);
      } catch (error) {
        console.error('Failed to read the wordbook:', error);
        return; // reported by checkSystemStatus in app.js
      }
      if (currentRun !== panelRun) return; // a newer call is on its way

      const rows = decks.map(deck => ({ deck, queue: getQueue(notes, deck), size: notes.filter(note => SuguAnkiWordbook.inDeck(note, deck)).length }))
        .filter(({ size }) => size > 0);
      $('wordbook-decks').replaceChildren(...rows.map(renderDeck));
      $('wordbook-empty').classList.toggle('hide', rows.length > 0);
      $('word-list-btn').classList.toggle('hide', rows.length === 0);
    }

    function renderDeck({ deck, queue, size }) {
      const button = element('button', 'wordbook-deck');
      button.type = 'button';
      const name = element('span', 'wordbook-deck-name', deck);
      name.append(element('span', 'wordbook-deck-size', t('wordbook_words', { n: size })));
      button.append(name, ...renderCounts(getCounts(queue)));
      button.addEventListener('click', () => startStudy(deck));
      return button;
    }

    const getCounts = queue => ({ fresh: queue.fresh.length, learning: queue.learning.length + queue.ahead.length, review: queue.review.length });

    function renderCounts(counts) {
      return ['fresh', 'learning', 'review'].map(kind => {
        const count = element('span', `study-count ${kind}${counts[kind] ? '' : ' none'}`, counts[kind]);
        count.title = `${t(`study_${kind}`)}: ${counts[kind]}`;
        count.setAttribute('aria-label', count.title);
        return count;
      });
    }

    // --- Review session ---
    // session: { deck, notes, current, answered, undos, shownAt, busy, timer }
    // current: { note, card, outcomes }, or null when there is nothing left to study
    let session = null;

    async function startStudy(deck) {
      try {
        session = { deck, notes: await SuguAnkiWordbook.getNotes(), current: null, answered: false, undos: [], shownAt: 0, busy: false, timer: null };
      } catch (error) {
        app.showToast(t('wordbook_error') + error.message, 'error');
        return;
      }
      $('study-deck').textContent = deck;
      $('toast').classList.add('hide'); // would cover the buttons
      studyModal.classList.remove('hide');
      showNext();
    }

    function stopStudy() {
      clearTimeout(session.timer);
      session = null;
      studyModal.classList.add('hide');
      $('study-card').replaceChildren();
      renderPanel();
    }

    function showNext(entry) {
      clearTimeout(session.timer);
      const queue = getQueue(session.notes, session.deck);
      const next = entry || [queue.learning, queue.review, queue.fresh, queue.ahead].flat()[0];
      session.current = next ? { ...next, outcomes: null } : null;
      session.answered = false;
      session.shownAt = Date.now();
      // A card may become due while the last screen is open
      if (!next && queue.nextLearning) {
        session.timer = setTimeout(() => showNext(), Math.min(Math.max(queue.nextLearning - Date.now(), 0) + 500, 60 * 1000));
      }
      renderStudy(queue);
    }

    function showAnswer() {
      if (!session || !session.current || session.answered) return;
      const { note, card } = session.current;
      session.current.outcomes = SuguAnkiWordbook.getOutcomes(note, card, getRetention());
      session.answered = true;
      renderStudy();
    }

    async function rate(rating) {
      if (!session || !session.current || !session.answered || session.busy) return;
      const active = session;
      const { note, card } = active.current;
      active.busy = true;
      try {
        // Again, because times have passed since the buttons were shown
        const outcome = SuguAnkiWordbook.getOutcomes(note, card, getRetention())[rating];
        const duration = Math.min(Date.now() - active.shownAt, MAX_ANSWER_MS);
        const result = await SuguAnkiWordbook.answer(note, card, rating, outcome, duration);
        replaceNote(active, result.note);
        active.undos.push(result.undo);
        if (session === active) showNext();
      } catch (error) {
        app.showToast(t('wordbook_error') + error.message, 'error');
      } finally {
        active.busy = false;
      }
    }

    async function undo() {
      if (!session || session.undos.length === 0 || session.busy) return;
      const active = session;
      const last = active.undos[active.undos.length - 1];
      active.busy = true;
      try {
        const note = await SuguAnkiWordbook.undoAnswer(active.notes.find(({ id }) => id === last.noteId), last);
        active.undos.pop();
        replaceNote(active, note);
        if (session === active) showNext({ note, card: last.card });
      } catch (error) {
        app.showToast(t('wordbook_error') + error.message, 'error');
      } finally {
        active.busy = false;
      }
    }

    function replaceNote(target, note) {
      target.notes = target.notes.map(other => (other.id === note.id ? note : other));
    }

    // "10m", "3d", ... until a card is shown again
    function formatInterval(card) {
      if (card.state !== State.Review) {
        const minutes = Math.max(1, Math.round((card.due - card.lastReview) / 60000));
        return minutes < 60 ? t('interval_minutes', { n: minutes }) : t('interval_hours', { n: Math.round(minutes / 60) });
      }
      const days = card.scheduledDays;
      const round = value => (value < 10 ? Math.round(value * 10) / 10 : Math.round(value));
      if (days < 31) return t('interval_days', { n: days });
      if (days < 365) return t('interval_months', { n: round(days / 30.4) });
      return t('interval_years', { n: round(days / 365) });
    }

    function renderStudy(queue = getQueue(session.notes, session.deck)) {
      const { current, answered } = session;
      $('study-counts').replaceChildren(...renderCounts(getCounts(queue)));
      $('study-undo-btn').disabled = session.undos.length === 0;
      $('study-edit-btn').classList.toggle('hide', !current);
      $('study-card').classList.toggle('hide', !current);
      $('study-done').classList.toggle('hide', !!current);
      $('study-show-btn').classList.toggle('hide', !current || answered);
      $('study-ratings').classList.toggle('hide', !current || !answered);

      if (!current) {
        $('study-done-detail').textContent = queue.nextLearning
          ? t('study_done_later', { n: Math.max(1, Math.ceil((queue.nextLearning - Date.now()) / 60000)) })
          : t('study_done_today');
        return;
      }
      const { front, back } = SuguAnkiCard.renderCard(current.note.data, current.card.ord, app.getCardTheme());
      $('study-card').innerHTML = answered ? back : front;
      const answerLine = $('study-card').querySelector('#answer');
      if (answerLine) answerLine.scrollIntoView({ block: 'nearest' });
      else $('study-card').scrollTop = 0;
      if (answered) {
        $('study-ratings').querySelectorAll('[data-rating]').forEach(button => {
          button.classList.toggle('hide', !getRatings().includes(Number(button.dataset.rating)));
          button.querySelector('.study-interval').textContent = formatInterval(current.outcomes[button.dataset.rating]);
        });
      }
    }

    $('study-close-btn').addEventListener('click', stopStudy);
    $('study-done-btn').addEventListener('click', stopStudy);
    $('study-undo-btn').addEventListener('click', undo);
    $('study-show-btn').addEventListener('click', showAnswer);
    $('study-card').addEventListener('click', showAnswer);
    $('study-ratings').querySelectorAll('[data-rating]').forEach(button => {
      button.addEventListener('click', () => rate(Number(button.dataset.rating)));
    });
    $('study-edit-btn').addEventListener('click', () => {
      const { note } = session.current;
      stopStudy();
      app.editNote(note);
    });

    // The same keys as in Anki, except that the numbers count the buttons shown
    document.addEventListener('keydown', e => {
      if (!session) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        undo();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.key === 'Escape') stopStudy();
      else if (e.key === ' ' || e.key === 'Enter') {
        // Reaches a focused button otherwise, too
        e.preventDefault();
        if (!session.current) stopStudy();
        else if (session.answered) rate(Rating.Good);
        else showAnswer();
      } else if (/^[1-4]$/.test(e.key) && getRatings()[e.key - 1]) rate(getRatings()[e.key - 1]);
    });

    // --- Word list ---
    const searchInput = $('word-list-search');
    const deckFilter = $('word-list-deck');
    let listedNotes = [];

    async function openList() {
      searchInput.value = '';
      deckFilter.value = '';
      await loadList();
      listModal.classList.remove('hide');
    }

    async function loadList() {
      const [decks, notes] = await Promise.all([SuguAnkiWordbook.getDecks(), SuguAnkiWordbook.getNotes()]);
      listedNotes = notes.sort((a, b) => b.created - a.created);
      const selected = deckFilter.value;
      deckFilter.replaceChildren(new Option(t('word_list_all_decks'), ''), ...decks.map(deck => new Option(deck, deck)));
      deckFilter.value = decks.includes(selected) ? selected : '';
      renderList();
    }

    function renderList() {
      const search = searchInput.value.trim().normalize('NFC').toLowerCase();
      const matches = listedNotes.filter(({ deck, data }) => SuguAnkiWordbook.inDeck({ deck }, deckFilter.value)
        && (!search || `${data.article} ${data.baseForm}\n${data.meaning}`.toLowerCase().includes(search)));
      $('word-list-items').replaceChildren(...matches.slice(0, MAX_LISTED_WORDS).map(renderNote));
      $('word-list-count').textContent = t(matches.length > MAX_LISTED_WORDS ? 'word_list_count_more' : 'wordbook_words', { n: matches.length, shown: MAX_LISTED_WORDS });
      $('word-list-delete-deck-btn').classList.toggle('hide', !deckFilter.value);
    }

    function describeDue({ cards }) {
      const started = cards.filter(card => card.state !== State.New);
      if (started.length === 0) return t('study_fresh');
      const due = Math.min(...started.map(card => card.due));
      return due <= Date.now() ? t('word_list_due') : new Date(due).toLocaleDateString(state.appLang, { year: 'numeric', month: 'numeric', day: 'numeric' });
    }

    function renderNote(note) {
      const { data } = note;
      const label = data.article ? `${data.article} ${data.baseForm}` : data.baseForm;
      const row = element('div', 'scan-item');
      const text = element('button', 'word-list-word');
      text.type = 'button';
      text.title = t('study_edit');
      const word = element('div', 'scan-item-word', label);
      word.lang = SuguAnkiCard.toLangAttribute(data.sourceLang);
      text.append(word, element('div', 'scan-item-meaning', data.meaning));
      text.addEventListener('click', () => {
        listModal.classList.add('hide');
        app.editNote(note);
      });
      const deleteBtn = element('button', 'scan-link-btn', t('word_list_delete'));
      deleteBtn.type = 'button';
      deleteBtn.addEventListener('click', async () => {
        if (!confirm(t('confirm_delete_word', { word: label }))) return;
        await change(() => SuguAnkiWordbook.deleteNote(note.id));
      });
      row.append(text, element('span', 'scan-item-status', describeDue(note)), deleteBtn);
      return row;
    }

    async function change(action) {
      try {
        await action();
        await loadList();
      } catch (error) {
        app.showToast(t('wordbook_error') + error.message, 'error');
      }
    }

    $('word-list-btn').addEventListener('click', () => openList().catch(error => app.showToast(t('wordbook_error') + error.message, 'error')));
    $('word-list-close-btn').addEventListener('click', () => listModal.classList.add('hide'));
    searchInput.addEventListener('input', renderList);
    deckFilter.addEventListener('change', renderList);
    $('word-list-delete-deck-btn').addEventListener('click', async () => {
      const deck = deckFilter.value;
      const n = listedNotes.filter(note => SuguAnkiWordbook.inDeck(note, deck)).length;
      if (!confirm(t('confirm_delete_deck', { name: deck, n }))) return;
      await change(() => SuguAnkiWordbook.deleteDeck(deck));
      app.reloadDecks();
    });

    // --- Backup ---
    async function saveBackup() {
      const json = await SuguAnkiWordbook.exportBackup();
      const now = new Date();
      const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(part => String(part).padStart(2, '0')).join('-');
      const name = `SuguAnki-${date}.json`;

      if (app.isAndroidApp) {
        // The Android WebView can neither download nor share by itself
        const { Filesystem, Share } = window.Capacitor.Plugins;
        const { uri } = await Filesystem.writeFile({ path: name, data: json, directory: 'CACHE', encoding: 'utf8' });
        await Share.share({ title: name, files: [uri] });
        return;
      }
      const file = new File([json], name, { type: 'application/json' });
      // On phones, sharing lets the user choose where to save the file. Downloads are not
      // reliable in an app on the home screen of an iPhone.
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file] });
        return;
      }
      const link = document.createElement('a');
      link.href = URL.createObjectURL(file);
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60 * 1000);
    }

    $('backup-save-btn').addEventListener('click', async () => {
      try {
        await saveBackup();
      } catch (error) {
        // Closing the share sheet is not an error
        if (error.name !== 'AbortError' && !/cancel/i.test(error.message)) app.showToast(t('wordbook_error') + error.message, 'error');
      }
    });
    $('backup-restore-btn').addEventListener('click', () => $('backup-file-input').click());
    $('backup-file-input').addEventListener('change', async () => {
      const file = $('backup-file-input').files[0];
      $('backup-file-input').value = '';
      if (!file) return;
      try {
        const n = await SuguAnkiWordbook.importBackup(await file.text());
        app.showToast(t('toast_backup_restored', { n }), 'success');
        app.reloadDecks();
      } catch (error) {
        app.showToast(error.message === 'not a backup' ? t('toast_backup_invalid') : t('wordbook_error') + error.message, 'error');
      }
    });

    // Cards become due over time and at the start of a new day
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) renderPanel();
    });
    // Not during a session, which changes the wordbook with every answer
    SuguAnkiWordbook.onChange(() => { if (!session) renderPanel(); });

    function render() {
      renderPanel();
      if (session) renderStudy();
    }

    render();
    return { render };
  }

  return { init };
})();
