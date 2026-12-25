// Page scan: read vocabulary from photos of pages, create cards for the selected
// words one by one, then review and register them. Used by app.js.
window.SuguAnkiScan = (() => {
  const STORAGE_KEY = 'suguanki_scan_items';
  const KIND_KEY = 'suguanki_scan_kind';
  const LEVEL_KEY = 'suguanki_scan_level';
  const MAX_IMAGE_SIZE = 1600; // long side of each image sent, in pixels
  const PARALLEL_REQUESTS = 3; // cards created at the same time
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

  function init(app) {
    const { state, t } = app;
    const $ = id => document.getElementById(id);
    const panel = $('scan-panel');
    const list = $('scan-list');
    const selectAll = $('scan-select-all');
    const markedBtn = $('scan-marked-btn');
    const kindSelect = $('scan-kind-select');
    const levelSelect = $('scan-level-select');
    const generateBtn = $('scan-generate-btn');
    const registerBtn = $('scan-register-btn');
    const cameraInput = $('scan-camera-input');
    const fileInput = $('scan-file-input');

    // Item: { word, meaning, example, marked, source, level, sourceLang, checked, status, data, lookedUp, inAnki }
    // source/level: see scan() in gemini.js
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
    const toGenerate = () => items.filter(item => item.checked && needsCard(item) && item.word.trim());
    const toRegister = () => items.filter(item => item.checked && item.status === 'done');

    // Already in Anki: only selected one by one, to not spend requests by accident
    const isSkipped = item => needsCard(item) && !!item.inAnki;

    // Words from a text have a level (CEFR). Easy ones are hidden and not selected,
    // unless the reader marked them or they already have a card.
    const isAtLevel = item => !item.level || item.level >= levelSelect.value;
    const isVisible = item => isAtLevel(item) || item.marked || !needsCard(item);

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
      if (app.isAndroidApp) {
        $('scan-pick-label').textContent = t('scan_pick_btn');
        $('scan-tip').textContent = t('scan_tip_android');
      }

      const scrollTop = list.scrollTop;
      list.replaceChildren(...items.filter(isVisible).map(renderItem));
      list.scrollTop = scrollTop;
      renderControls();
    }

    function renderControls() {
      $('scan-progress').classList.toggle('hide', !progress);
      if (progress) $('scan-progress-text').textContent = stopRequested ? t('scan_stopping') : t(progress.waiting ? 'scan_waiting' : progress.key, progress);
      $('scan-stop-btn').classList.toggle('hide', !progress || !progress.canStop || stopRequested);

      const busy = !!progress;
      [cameraInput, fileInput, kindSelect, $('scan-camera-btn'), $('scan-pick-btn'), $('scan-clear-btn')].forEach(el => { el.disabled = busy; });

      const selectable = items.filter(item => !isFinished(item));
      const inBulk = selectable.filter(item => isVisible(item) && !isSkipped(item));
      const checkedInBulk = inBulk.filter(item => item.checked);
      const anyChecked = selectable.some(item => item.checked);
      $('scan-toolbar').classList.toggle('hide', selectable.length === 0);
      selectAll.checked = inBulk.length > 0 && checkedInBulk.length === inBulk.length;
      selectAll.indeterminate = anyChecked && !selectAll.checked;
      selectAll.disabled = markedBtn.disabled = levelSelect.disabled = busy;
      markedBtn.classList.toggle('hide', !inBulk.some(item => item.marked));
      $('scan-level').classList.toggle('hide', !selectable.some(item => item.level));
      $('scan-level').title = t('scan_level_title');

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
      checkbox.disabled = !!progress || isFinished(item);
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
        input.disabled = !!progress;
        input.addEventListener('input', () => {
          item.word = input.value;
          if (item.inAnki) status.remove(); // was about the previous spelling
          item.lookedUp = item.inAnki = false;
          saveItems();
          renderControls();
        });
        text.append(input);
      } else {
        text.append(element('div', 'scan-item-word', label));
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
      if (item.status !== 'new') return element('span', `scan-item-status ${item.status}`, t(`scan_status_${item.status}`));
      if (item.inAnki) return element('span', 'scan-item-status', t('scan_in_anki'));
      if (item.marked) return element('span', 'scan-item-status', t('scan_marked'));
      if (item.level) return element('span', 'scan-item-status', item.level);
      return null;
    }

    function openItem(item) {
      // A card being generated from the word input is about to take over the preview
      if (state.generating) return;
      app.showCard(item.data);
    }

    // --- Actions ---
    // Runs one long action at a time and keeps the progress line up to date
    async function run(key, n, canStop, action) {
      stopRequested = false;
      progress = { key, i: 0, n, canStop };
      render();
      try {
        await action(i => {
          progress.i = i;
          renderControls();
        });
      } finally {
        progress = null;
        update();
      }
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

    async function scanFiles(files) {
      if (files.length === 0 || progress) return;
      if (!state.geminiConfigured) {
        app.showToast(t('toast_gemini_key_required'), 'warning');
        return;
      }

      const sourceLang = app.getSourceLang();
      const known = SuguAnkiRegistered.createWordSet(sourceLang);
      items.filter(item => item.sourceLang === sourceLang).forEach(item => known.add(item.word));
      const newItems = [];
      let skipped = 0;
      let failed = false;

      await run('scan_reading', files.length, files.length > 1, async setProgress => {
        for (let i = 0; i < files.length && !stopRequested; i++) {
          setProgress(i + 1);
          let images;
          try {
            images = await prepareImages(files[i]);
          } catch (error) {
            console.error('Failed to read image:', error);
            app.showToast(t('toast_scan_unreadable'), 'error');
            failed = true;
            continue;
          }
          try {
            const entries = await callGemini('scan', { images, sourceLang, targetLang: app.getTargetLang(), kind: kindSelect.value });
            if (!entries) break;
            // In a text, marks show which words the reader wants
            const onlyMarked = entries.some(entry => entry.source === 'text' && entry.marked);
            entries.forEach(entry => {
              if (known.has(entry.word)) return;
              known.add(entry.word);
              const checked = entry.source !== 'text' || (onlyMarked ? entry.marked : isAtLevel(entry));
              const item = { ...entry, sourceLang, checked, status: 'new', data: null };
              items.push(item);
              newItems.push(item);
            });
            skipped += await skipRegistered(newItems);
            update();
          } catch (error) {
            app.showGeminiError(error);
            failed = true;
            break;
          }
        }
      });

      // Keep the error message visible if something went wrong
      if (failed) return;
      const found = newItems.length;
      const note = skipped ? `\n${t('toast_scan_skipped', { n: skipped })}` : '';
      app.showToast(found ? t('toast_scan_found', { n: found, selected: newItems.filter(item => item.checked).length }) + note : t('toast_scan_no_new'), found ? 'success' : 'info');
      if (found) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
          item.data = { ...card, targetLang, allowDuplicate: !!item.inAnki };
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

    // --- Events ---
    kindSelect.value = localStorage.getItem(KIND_KEY) || 'auto';
    kindSelect.addEventListener('change', () => localStorage.setItem(KIND_KEY, kindSelect.value));
    levelSelect.value = localStorage.getItem(LEVEL_KEY) || 'B1';
    levelSelect.addEventListener('change', () => {
      localStorage.setItem(LEVEL_KEY, levelSelect.value);
      items.filter(item => item.level && needsCard(item)).forEach(item => { item.checked = isAtLevel(item) && !isSkipped(item); });
      update();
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

    document.addEventListener('paste', e => {
      const files = Array.from(e.clipboardData ? e.clipboardData.files : []).filter(file => file.type.startsWith('image/'));
      if (files.length === 0) return;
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
      items.filter(item => !isFinished(item)).forEach(item => { item.checked = selectAll.checked && isVisible(item) && !isSkipped(item); });
      update();
    });
    markedBtn.addEventListener('click', () => {
      items.filter(item => !isFinished(item)).forEach(item => { item.checked = item.marked && !isSkipped(item); });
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
    return { render, markAdded };
  }

  return { init };
})();
