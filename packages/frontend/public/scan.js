// Page scan: read the words on photos of pages or in pasted text, find their dictionary
// forms and rate their difficulty. Then create cards for the words the user selects, one by one, and
// review and register them. Used by app.js.
window.SuguAnkiScan = (() => {
  const STORAGE_KEY = 'suguanki_scan_items';
  const KIND_KEY = 'suguanki_scan_kind';
  const LEVEL_KEY = 'suguanki_scan_level';
  const SORT_KEY = 'suguanki_scan_sort';
  const MAX_IMAGE_SIZE = 1600; // long side of each image sent, in pixels
  const MAX_TEXT_LENGTH = 3000; // characters per request, about as much as a page
  const PARALLEL_REQUESTS = 3;
  const NORMALIZE_BATCH = 80; // words per request
  const LABEL_BATCH = 200;
  const MAX_FAILURES_IN_A_ROW = 3; // then stop: likely offline or a wrong API key
  const MAX_QUOTA_WAITS = 5; // per request
  const CROP_SIZE = 0.56; // of the page width/height, so neighboring crops overlap

  // Draw part of a photo (given in fractions of its size) as a JPEG
  function cropImage(bitmap, x, y, size) {
    const width = bitmap.width * size;
    const height = bitmap.height * size;
    const scale = Math.min(1, MAX_IMAGE_SIZE / Math.max(width, height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff'; // transparent images would turn black in JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, bitmap.width * x, bitmap.height * y, width, height, 0, 0, canvas.width, canvas.height);
    return { mimeType: 'image/jpeg', data: canvas.toDataURL('image/jpeg', 0.85).split(',')[1] };
  }

  // The whole page plus its four quarters. From the whole page alone Gemini often
  // misses highlighter and other marks. Rejects files the browser can't decode.
  async function prepareImages(file) {
    const bitmap = await createImageBitmap(file); // applies the EXIF rotation
    const far = 1 - CROP_SIZE;
    const images = [
      cropImage(bitmap, 0, 0, 1),
      ...[[0, 0], [0, far], [far, 0], [far, far]].map(([x, y]) => cropImage(bitmap, x, y, CROP_SIZE))
    ];
    bitmap.close();
    return images;
  }

  // Where a long text may be divided, best first: paragraph, sentence at the end of a line,
  // sentence, line (word lists), word
  const TEXT_BREAKS = [/\n\s*\n/g, /[.!?…。！？]["'”’»)」』]*[^\S\n]*\n/g, /[.!?…]["'”’»)]*\s+|[。！？][」』]*/g, /\n/g, /\s+/g];

  // Divides a text into parts of up to MAX_TEXT_LENGTH that are sent like pages.
  // Joined together, they are the text again.
  function splitText(text) {
    const parts = [];
    let rest = text;
    while (rest.length > MAX_TEXT_LENGTH) {
      const head = rest.slice(0, MAX_TEXT_LENGTH);
      let end = MAX_TEXT_LENGTH;
      for (const pattern of TEXT_BREAKS) {
        const last = [...head.matchAll(pattern)].pop();
        if (!last || last.index < MAX_TEXT_LENGTH / 2) continue; // no tiny parts
        end = last.index + last[0].length;
        break;
      }
      parts.push(rest.slice(0, end));
      rest = rest.slice(end);
    }
    return [...parts, rest].filter(part => part.trim());
  }

  function init(app) {
    const { state, t } = app;
    const $ = id => document.getElementById(id);
    const panel = $('scan-panel');
    const list = $('scan-list');
    const selectAll = $('scan-select-all');
    const markedBtn = $('scan-marked-btn');
    const kindSelect = $('scan-kind-select');
    const levelSelect = $('scan-level-select');
    const sortSelect = $('scan-sort-select');
    const resumeBtn = $('scan-resume-btn');
    const generateBtn = $('scan-generate-btn');
    const registerBtn = $('scan-register-btn');
    const cameraInput = $('scan-camera-input');
    const fileInput = $('scan-file-input');
    const textModal = $('scan-text-modal');
    const textInput = $('scan-text-input');

    // Item: { word, meaning, example, marked, source, pending, level, sourceLang, checked, status, data, lookedUp, inAnki }
    // source: see scan() in gemini.js
    // pending: the next step a word still needs before it can be selected: "normalize" -> "label"
    // status: new -> generating -> done | error, done -> added | duplicate
    // data: the generated card, the same object the field editor modifies
    // lookedUp/inAnki: whether Anki was searched for the word, and whether it has a card
    let items = loadItems();
    let progress = null; // { key, i, n, canStop, waiting } while something is running
    let stopRequested = false;

    function loadItems() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        // Work that was interrupted by closing the app starts over
        saved.forEach(item => { if (item.status === 'generating') item.status = 'new'; });
        return saved;
      } catch (e) {
        return [];
      }
    }

    // Kept across restarts so generated cards (and the quota spent on them) aren't lost
    function saveItems() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch (e) {
        console.warn('Failed to save scanned words:', e);
      }
    }

    const needsCard = item => item.status === 'new' || item.status === 'error';
    const isFinished = item => item.status === 'added' || item.status === 'duplicate';
    // Cards are created and registered in the order the list is sorted
    const toGenerate = () => sorted(items).filter(item => item.checked && !item.pending && needsCard(item) && item.word.trim());
    const toRegister = () => sorted(items).filter(item => item.checked && item.status === 'done');

    // Already in Anki: only selected one by one, to not spend requests by accident
    const isSkipped = item => needsCard(item) && !!item.inAnki;

    // Selected words are always visible, so that no card is created unnoticed
    const isVisible = item => !item.level || item.level >= levelSelect.value || item.checked || item.marked || !needsCard(item);

    function sorted(list) {
      const label = item => (item.data ? item.data.baseForm : item.word);
      const byWord = (a, b) => label(a).localeCompare(label(b), undefined, { sensitivity: 'base' });
      // Words without a level come last
      const byLevel = direction => (a, b) => (!a.level || !b.level ? !a.level - !b.level : direction * a.level.localeCompare(b.level));
      const compare = { hard: byLevel(-1), easy: byLevel(1), word: byWord }[sortSelect.value];
      return compare ? [...list].sort(compare) : list; // the sort is stable
    }

    // Deselects words that already have a card in Anki and returns how many there were.
    // Each word is looked up once, so the user can select it again.
    async function skipRegistered(targets) {
      const pending = targets.filter(item => !item.lookedUp);
      if (!state.ankiConnected || pending.length === 0) return 0;
      let skipped = 0;
      for (const sourceLang of new Set(pending.map(item => item.sourceLang))) {
        const group = pending.filter(item => item.sourceLang === sourceLang);
        const registered = await app.findRegistered(group.map(item => item.word), sourceLang);
        if (!registered) break;
        group.forEach(item => {
          item.lookedUp = true;
          if (!registered.has(item.word)) return;
          item.inAnki = true;
          item.checked = false;
          skipped++;
        });
      }
      return skipped;
    }

    // --- Rendering ---
    function update() {
      saveItems();
      render();
    }

    function render() {
      panel.classList.toggle('hide', items.length === 0 && !progress);
      if (app.isAndroidApp) $('scan-pick-label').textContent = t('scan_pick_btn');
      if (app.isAndroidApp || app.isWebApp) $('scan-tip').textContent = t('scan_tip_android');

      const scrollTop = list.scrollTop;
      list.replaceChildren(...sorted(items.filter(isVisible)).map(renderItem));
      list.scrollTop = scrollTop;
      renderControls();
    }

    function renderControls() {
      $('scan-progress').classList.toggle('hide', !progress);
      if (progress) $('scan-progress-text').textContent = stopRequested ? t('scan_stopping') : t(progress.waiting ? 'scan_waiting' : progress.key, progress);
      $('scan-stop-btn').classList.toggle('hide', !progress || !progress.canStop || stopRequested);

      const busy = !!progress;
      app.renderDestination();
      [cameraInput, fileInput, kindSelect, $('scan-camera-btn'), $('scan-pick-btn'), $('scan-text-btn'), $('scan-clear-btn')].forEach(el => { el.disabled = busy; });

      const selectable = items.filter(item => !isFinished(item) && !item.pending);
      const inBulk = selectable.filter(item => isVisible(item) && !isSkipped(item));
      const checkedInBulk = inBulk.filter(item => item.checked);
      const anyChecked = selectable.some(item => item.checked);
      $('scan-toolbar').classList.toggle('hide', selectable.length === 0);
      selectAll.checked = inBulk.length > 0 && checkedInBulk.length === inBulk.length;
      selectAll.indeterminate = anyChecked && !selectAll.checked;
      selectAll.disabled = markedBtn.disabled = levelSelect.disabled = sortSelect.disabled = busy;
      markedBtn.classList.toggle('hide', !inBulk.some(item => item.marked));
      $('scan-level').classList.toggle('hide', !selectable.some(item => item.level));
      $('scan-level').title = t('scan_level_title');

      const pending = items.filter(item => item.pending).length;
      resumeBtn.textContent = t('scan_resume', { n: pending });
      resumeBtn.classList.toggle('hide', busy || pending === 0);

      const generating = toGenerate();
      generateBtn.textContent = t('scan_generate', { n: generating.length });
      generateBtn.classList.toggle('hide', !selectable.some(needsCard));
      generateBtn.disabled = busy || generating.length === 0;

      const registering = toRegister();
      registerBtn.textContent = t('scan_register', { n: registering.length });
      registerBtn.classList.toggle('hide', !selectable.some(item => item.status === 'done'));
      registerBtn.disabled = busy || registering.length === 0;
    }

    function element(tag, className, text) {
      const el = document.createElement(tag);
      el.className = className;
      if (text !== undefined) el.textContent = text;
      return el;
    }

    function renderItem(item) {
      const row = element('div', `scan-item ${isFinished(item) ? 'added' : ''}`);
      if (item.data && item.data === state.currentData) row.classList.add('current');

      const label = item.data ? item.data.baseForm : item.word;
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = item.checked;
      checkbox.disabled = !!progress || !!item.pending || isFinished(item);
      checkbox.setAttribute('aria-label', label);
      checkbox.addEventListener('change', () => {
        item.checked = checkbox.checked;
        saveItems();
        renderControls();
      });

      const text = element('div', 'scan-item-text');
      const status = renderStatus(item);
      if (needsCard(item)) {
        // Misread words can be corrected before spending a request on them
        const input = document.createElement('input');
        input.type = 'text';
        input.value = item.word;
        input.lang = SuguAnkiCard.toLangAttribute(item.sourceLang);
        input.disabled = !!progress || !!item.pending;
        input.addEventListener('input', () => {
          item.word = input.value;
          if (status) status.remove(); // was about the previous spelling
          item.lookedUp = item.inAnki = false;
          saveItems();
          renderControls();
        });
        text.append(input);
      } else {
        const word = element('div', 'scan-item-word', label);
        word.lang = SuguAnkiCard.toLangAttribute(item.sourceLang);
        text.append(word);
      }
      const meaning = item.data ? item.data.meaning : item.meaning;
      if (meaning) text.append(element('div', 'scan-item-meaning', meaning));

      row.append(checkbox, text);
      if (status) row.append(status);
      return row;
    }

    function renderStatus(item) {
      // Duplicates can be opened too, to add them anyway
      if (item.status === 'done' || item.status === 'duplicate') {
        const openBtn = element('button', 'scan-link-btn', t(`scan_status_${item.status}`));
        openBtn.type = 'button';
        openBtn.addEventListener('click', () => openItem(item));
        return openBtn;
      }
      if (item.pending) return element('span', 'scan-item-status', t('scan_pending'));
      if (item.status !== 'new') return element('span', `scan-item-status ${item.status}`, t(`scan_status_${item.status}`));
      const notes = [item.inAnki && t('scan_in_anki'), item.marked && t('scan_marked'), item.level].filter(note => note);
      return notes.length > 0 ? element('span', 'scan-item-status', notes.join(' · ')) : null;
    }

    function openItem(item) {
      // A card being generated from the word input is about to take over the preview
      if (state.generating) return;
      app.showCard(item.data);
    }

    // --- Actions ---
    // Runs one long action at a time and keeps the progress line up to date.
    // Resolves to false if the user stopped it.
    async function run(key, n, canStop, action) {
      stopRequested = false;
      progress = { key, i: 0, n, canStop };
      render();
      try {
        await action(i => {
          progress.i = i;
          renderControls();
        });
        return !stopRequested;
      } finally {
        progress = null;
        update();
      }
    }

    // Runs action(entry) for each entry, a few at a time, until one fails or the user stops
    async function inParallel(entries, action) {
      const queue = [...entries];
      let error = null;
      const work = async () => {
        while (queue.length > 0 && !stopRequested && !error) {
          try {
            await action(queue.shift());
          } catch (e) {
            error = e;
          }
        }
      };
      await Promise.all(Array.from({ length: PARALLEL_REQUESTS }, work));
      if (error) throw error;
    }

    // Calls Gemini, waiting as long as the per-minute quota requires. Resolves to null
    // if the user stops while waiting.
    async function callGemini(action, params) {
      for (let waits = 0; ; waits++) {
        while (progress.waiting) {
          if (stopRequested) return null;
          await waitASecond();
        }
        try {
          return await app.callGemini(action, params);
        } catch (error) {
          if (error.retryAfter === undefined || waits >= MAX_QUOTA_WAITS) throw error;
          if (stopRequested) return null;
          startWaiting(error.retryAfter + 1);
        }
      }
    }

    const waitASecond = () => new Promise(resolve => setTimeout(resolve, 1000));

    // One countdown for all parallel requests: they share the quota
    async function startWaiting(seconds) {
      if (progress.waiting) {
        progress.waiting = Math.max(progress.waiting, seconds);
        return;
      }
      progress.waiting = seconds;
      while (progress && progress.waiting > 0) {
        renderControls();
        await waitASecond();
        if (progress) progress.waiting--;
      }
      if (progress) renderControls();
    }

    function scanFiles(files) {
      return scanPages(files, 'scan_reading', async file => ({ images: await prepareImages(file) }));
    }

    async function scanText() {
      const parts = splitText(textInput.value.trim());
      textModal.classList.add('hide');
      await scanPages(parts, 'scan_reading_text', text => ({ text }), read => {
        textInput.value = parts.slice(read).join(''); // what is left can be sent again
      });
    }

    // toPage(source) returns what scan() in gemini.js reads: images or text.
    // onRead(n) is called when the first n sources have been read.
    async function scanPages(sources, key, toPage, onRead = () => {}) {
      if (sources.length === 0 || progress) return;
      if (!state.geminiConfigured) {
        app.showToast(t('toast_gemini_key_required'), 'warning');
        return;
      }

      const sourceLang = app.getSourceLang();
      const known = SuguAnkiRegistered.createWordIndex(sourceLang);
      items.filter(item => item.sourceLang === sourceLang).forEach(item => known.add(item.word, item));
      let unreadable = false;
      let error = null;

      // Step 1: all words, page by page
      const finished = await run(key, sources.length, sources.length > 1, async setProgress => {
        for (let i = 0; i < sources.length && !stopRequested; i++) {
          setProgress(i + 1);
          let page;
          try {
            page = await toPage(sources[i]);
          } catch (e) {
            console.error('Failed to read image:', e);
            app.showToast(t('toast_scan_unreadable'), 'error');
            unreadable = true;
            continue;
          }
          try {
            const entries = await callGemini('scan', { ...page, sourceLang, kind: kindSelect.value });
            if (!entries) break;
            entries.forEach(entry => {
              if (known.get(entry.word)) return;
              const item = { ...entry, sourceLang, pending: 'normalize', checked: false, status: 'new', data: null };
              known.add(entry.word, item);
              items.push(item);
            });
            onRead(i + 1);
            update();
          } catch (e) {
            error = e;
            break;
          }
        }
      });
      if (error) app.showGeminiError(error);
      if (error || !finished) return; // what was read can be continued with the resume button

      const result = await prepareItems();
      // Keep the message about an unreadable image visible
      if (!unreadable || result.error) reportPrepared(result);
    }

    // Steps 2 and 3 for all words that still need them. Each step is saved, so it can be
    // continued after an error, a stop, or a restart.
    async function prepareItems() {
      const targets = items.filter(item => item.pending);
      let skipped = 0;
      try {
        if (!await runStep('scan_normalizing', 'normalize', NORMALIZE_BATCH, normalizeBatch, async () => {
          skipped = await skipRegistered(mergeDuplicates());
        })) return { stopped: true };
        if (!await runStep('scan_labeling', 'label', LABEL_BATCH, labelBatch)) return { stopped: true };
      } catch (error) {
        return { error };
      }
      return { found: targets.filter(item => items.includes(item)).length, skipped };
    }

    function reportPrepared({ found, skipped, error, stopped }) {
      if (stopped) return;
      if (error) {
        app.showGeminiError(error);
        return;
      }
      const note = skipped ? `\n${t('toast_scan_skipped', { n: skipped })}` : '';
      app.showToast(found ? t('toast_scan_found', { n: found }) + note : t('toast_scan_no_new'), found ? 'success' : 'info');
      if (found) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Sends the words waiting for a step in batches of one language each.
    // Resolves to false if the user stopped it.
    async function runStep(key, step, batchSize, action, finish = () => {}) {
      const waiting = items.filter(item => item.pending === step);
      const batches = [];
      new Set(waiting.map(item => item.sourceLang)).forEach(sourceLang => {
        const group = waiting.filter(item => item.sourceLang === sourceLang);
        for (let i = 0; i < group.length; i += batchSize) batches.push(group.slice(i, i + batchSize));
      });
      let done = 0;
      return run(key, waiting.length, true, async setProgress => {
        try {
          await inParallel(batches, async batch => {
            if (!await action(batch)) return;
            done += batch.length;
            saveItems();
            setProgress(done);
            render();
          });
        } finally {
          await finish();
        }
      });
    }

    async function normalizeBatch(batch) {
      const results = await callGemini('normalizeWords', {
        items: batch.map(({ word, meaning, example, source }) => ({ word, meaning, example, source })),
        sourceLang: batch[0].sourceLang,
        targetLang: app.getTargetLang()
      });
      if (!results) return false;
      batch.forEach((item, i) => {
        const { word, meaning } = results[i];
        // Not worth a card (a name, a number), unless the book or the reader says it is
        if (!word && item.source === 'text' && !item.marked) {
          items.splice(items.indexOf(item), 1);
          return;
        }
        Object.assign(item, { word: word || item.word, meaning, pending: 'label' });
      });
      return true;
    }

    async function labelBatch(batch) {
      const levels = await callGemini('labelWords', {
        items: batch.map(({ word, meaning }) => ({ word, meaning })),
        sourceLang: batch[0].sourceLang
      });
      if (!levels) return false;
      batch.forEach((item, i) => Object.assign(item, { level: levels[i], pending: undefined }));
      return true;
    }

    // Different forms of a word have become the same. Returns the new words that are left.
    // A vocabulary list is preselected; from a text, the user chooses.
    function mergeDuplicates() {
      const isNew = item => item.pending === 'label' && !item.lookedUp;
      const indexes = {};
      const indexOf = ({ sourceLang }) => indexes[sourceLang] || (indexes[sourceLang] = SuguAnkiRegistered.createWordIndex(sourceLang));
      items.filter(item => !isNew(item) && item.pending !== 'normalize').forEach(item => indexOf(item).add(item.word, item));

      const fresh = [];
      items = items.filter(item => {
        if (!isNew(item)) return true;
        const known = indexOf(item).get(item.word);
        if (known) {
          if (item.marked && !known.marked) {
            known.marked = true;
            if (needsCard(known) && !isSkipped(known)) known.checked = true;
          }
          return false;
        }
        indexOf(item).add(item.word, item);
        item.checked = item.source !== 'text' || item.marked;
        fresh.push(item);
        return true;
      });
      return fresh;
    }

    async function generateCards() {
      if (toGenerate().length === 0 || progress) return;
      if (!state.geminiConfigured) {
        app.showToast(t('toast_gemini_key_required'), 'warning');
        return;
      }

      // Words scanned while Anki was closed, or corrected since
      let skipped = 0;
      if (state.ankiConnected && toGenerate().some(item => !item.lookedUp)) {
        await run('scan_checking', 0, false, async () => { skipped = await skipRegistered(toGenerate()); });
      }
      const skippedNote = skipped ? t('toast_scan_skipped', { n: skipped }) : '';
      const targets = toGenerate();
      if (targets.length === 0) {
        app.showToast(skippedNote, 'info');
        return;
      }

      const targetLang = app.getTargetLang();
      let done = 0;
      let failed = 0;
      let lastError = null;

      let failuresInARow = 0;
      let finished = 0;
      const queue = [...targets];

      // One request per word: a failure or an odd entry can't affect the other cards
      async function createNext() {
        const item = queue.shift();
        item.status = 'generating';
        render();
        try {
          const { word, meaning, example, source, sourceLang } = item;
          const card = await callGemini('generate', {
            word, meaning, example, source, sourceLang, targetLang, customFieldsList: app.getCustomFieldsList(sourceLang)
          });
          if (!card) {
            item.status = 'new'; // stopped before it was sent
            return;
          }
          item.data = { ...card, sourceLang, targetLang, allowDuplicate: !!item.inAnki };
          item.status = 'done';
          done++;
          failuresInARow = 0;
        } catch (error) {
          lastError = error;
          item.status = 'error';
          failed++;
          failuresInARow++;
          // No point in sending the rest once the quota is used up
          if (app.isQuotaError(error) || failuresInARow >= MAX_FAILURES_IN_A_ROW) queue.length = 0;
        }
        finished++;
      }

      await run('scan_generating', targets.length, true, async setProgress => {
        const work = async () => {
          while (queue.length > 0 && !stopRequested) {
            await createNext();
            saveItems();
            setProgress(finished);
            render();
          }
        };
        await Promise.all(Array.from({ length: PARALLEL_REQUESTS }, work));
      });

      if (lastError && app.isQuotaError(lastError)) app.showGeminiError(lastError);
      else if (failed) app.showToast(`${t('toast_scan_failed', { n: failed })}\n${lastError.message}`, 'error');
      else if (done) app.showToast(t('toast_scan_generated', { n: done }) + (skippedNote && `\n${skippedNote}`), 'success');
    }

    async function registerCards() {
      const targets = toRegister();
      // state.generating: the current card is about to be replaced
      if (targets.length === 0 || progress || state.generating || state.registering) return;
      const deckName = app.getTargetDeck();
      if (!deckName) return;

      let added = 0;
      let duplicates = 0;
      let empty = 0;
      let lastError = null;

      app.setRegistering(true);
      try {
        await run('scan_registering', targets.length, true, async setProgress => {
          for (let i = 0; i < targets.length && !stopRequested; i++) {
            setProgress(i + 1);
            try {
              const { cardGenerated } = await app.registerCard(targets[i].data, deckName);
              if (!cardGenerated) empty++;
              finish(targets[i], 'added');
              added++;
            } catch (error) {
              if (app.isDuplicateError(error)) {
                finish(targets[i], 'duplicate');
                duplicates++;
              } else {
                lastError = error;
                break;
              }
            }
          }
        });
      } finally {
        app.setRegistering(false);
      }

      if (lastError) {
        app.showToast(t('toast_add_error') + lastError.message, 'error');
      } else if (empty) {
        app.showToast(t('toast_no_cards_generated'), 'error');
      } else {
        const note = duplicates ? t('toast_scan_duplicates', { n: duplicates }) : '';
        app.showToast(t('toast_scan_registered', { n: added, name: deckName }) + note, added ? 'success' : 'info');
      }
    }

    function finish(item, status) {
      item.status = status;
      item.checked = false;
      if (item.data === state.currentData) app.clearCard();
      update();
    }

    // Called when a card was registered from the preview. Returns whether it is a scanned one.
    function markAdded(data) {
      const item = items.find(i => i.data === data);
      if (!item) return false;
      item.status = 'added';
      item.checked = false;
      update();
      return true;
    }

    // Called when cards are saved elsewhere from now on (Anki or the wordbook):
    // the words have to be looked up there again
    function forgetRegistered() {
      items.forEach(item => {
        item.lookedUp = item.inAnki = false;
        if (item.data) item.data.allowDuplicate = false;
        if (item.status === 'duplicate') item.status = 'done';
      });
      update();
    }

    // --- Events ---
    kindSelect.value = localStorage.getItem(KIND_KEY) || 'auto';
    kindSelect.addEventListener('change', () => localStorage.setItem(KIND_KEY, kindSelect.value));
    levelSelect.value = localStorage.getItem(LEVEL_KEY) || 'A1';
    levelSelect.addEventListener('change', () => {
      localStorage.setItem(LEVEL_KEY, levelSelect.value);
      render();
    });
    sortSelect.value = localStorage.getItem(SORT_KEY) || 'page';
    sortSelect.addEventListener('change', () => {
      localStorage.setItem(SORT_KEY, sortSelect.value);
      render();
    });
    resumeBtn.addEventListener('click', async () => {
      if (!progress) reportPrepared(await prepareItems());
    });

    const cameraBtn = $('scan-camera-btn');
    cameraBtn.classList.toggle('hide', !app.isAndroidApp);
    cameraBtn.addEventListener('click', () => cameraInput.click());
    $('scan-pick-btn').addEventListener('click', () => fileInput.click());
    [cameraInput, fileInput].forEach(input => {
      input.addEventListener('change', () => {
        const files = Array.from(input.files);
        input.value = ''; // lets the same file be chosen again
        scanFiles(files);
      });
    });

    const updateTextStart = () => { $('scan-text-start-btn').disabled = !textInput.value.trim(); };
    $('scan-text-btn').addEventListener('click', () => {
      textModal.classList.remove('hide');
      updateTextStart();
      textInput.focus();
    });
    textInput.addEventListener('input', updateTextStart);
    $('scan-text-cancel-btn').addEventListener('click', () => textModal.classList.add('hide'));
    $('scan-text-start-btn').addEventListener('click', scanText);

    document.addEventListener('paste', e => {
      const files = Array.from(e.clipboardData ? e.clipboardData.files : []).filter(file => file.type.startsWith('image/'));
      // Apps like Word add a picture of copied text: in the text dialog, the text is wanted
      if (files.length === 0 || !textModal.classList.contains('hide')) return;
      e.preventDefault();
      scanFiles(files);
    });

    // Without preventDefault, dropping a file would navigate the window to it
    const hasFiles = e => e.dataTransfer && Array.from(e.dataTransfer.types).includes('Files');
    document.addEventListener('dragover', e => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      document.body.classList.add('drop-target');
    });
    document.addEventListener('dragleave', e => {
      if (!e.relatedTarget) document.body.classList.remove('drop-target');
    });
    document.addEventListener('drop', e => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      document.body.classList.remove('drop-target');
      scanFiles(Array.from(e.dataTransfer.files));
    });

    selectAll.addEventListener('change', () => {
      items.filter(item => !isFinished(item) && !item.pending).forEach(item => { item.checked = selectAll.checked && isVisible(item) && !isSkipped(item); });
      update();
    });
    markedBtn.addEventListener('click', () => {
      items.filter(item => !isFinished(item) && !item.pending).forEach(item => { item.checked = item.marked && !isSkipped(item); });
      update();
    });
    $('scan-stop-btn').addEventListener('click', () => {
      stopRequested = true;
      renderControls();
    });
    $('scan-clear-btn').addEventListener('click', () => {
      const unregistered = items.filter(item => item.status === 'done').length;
      if (unregistered && !confirm(t('scan_clear_confirm', { n: unregistered }))) return;
      items = [];
      update();
    });
    generateBtn.addEventListener('click', generateCards);
    registerBtn.addEventListener('click', registerCards);

    // Edits in the field editor change item.data directly: keep the list and storage in sync
    $('card-preview-fields').addEventListener('change', () => {
      if (items.some(item => item.data && item.data === state.currentData)) update();
    });

    render();
    return { render, markAdded, forgetRegistered, isBusy: () => !!progress };
  }

  return { init };
})();
