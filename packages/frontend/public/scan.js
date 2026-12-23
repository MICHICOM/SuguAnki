// Page scan: read vocabulary from photos of pages, create cards for the selected
// words in batches, then review and register them. Used by app.js.
window.SuguAnkiScan = (() => {
  const STORAGE_KEY = 'suguanki_scan_items';
  const MAX_IMAGE_SIZE = 1600; // long side of each image sent, in pixels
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
    const generateBtn = $('scan-generate-btn');
    const registerBtn = $('scan-register-btn');
    const cameraInput = $('scan-camera-input');
    const fileInput = $('scan-file-input');

    // Item: { word, meaning, example, marked, sourceLang, checked, status, data }
    // status: new -> generating -> done | error, done -> added | duplicate
    // data: the generated card, the same object the field editor modifies
    let items = loadItems();
    let progress = null; // { key, i, n, canStop } while something is running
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

    // Words of one request must share the language they were scanned in
    function makeBatches(targets) {
      const batches = [];
      targets.forEach(item => {
        const last = batches[batches.length - 1];
        if (last && last.length < SuguAnkiGemini.BATCH_SIZE && last[0].sourceLang === item.sourceLang) {
          last.push(item);
        } else {
          batches.push([item]);
        }
      });
      return batches;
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
      list.replaceChildren(...items.map(renderItem));
      list.scrollTop = scrollTop;
      renderControls();
    }

    function renderControls() {
      $('scan-progress').classList.toggle('hide', !progress);
      if (progress) $('scan-progress-text').textContent = stopRequested ? t('scan_stopping') : t(progress.key, progress);
      $('scan-stop-btn').classList.toggle('hide', !progress || !progress.canStop || stopRequested);

      const busy = !!progress;
      [cameraInput, fileInput, $('scan-camera-btn'), $('scan-pick-btn'), $('scan-clear-btn')].forEach(el => { el.disabled = busy; });

      const selectable = items.filter(item => !isFinished(item));
      const checked = selectable.filter(item => item.checked);
      $('scan-toolbar').classList.toggle('hide', selectable.length === 0);
      selectAll.checked = selectable.length > 0 && checked.length === selectable.length;
      selectAll.indeterminate = checked.length > 0 && checked.length < selectable.length;
      selectAll.disabled = markedBtn.disabled = busy;
      markedBtn.classList.toggle('hide', !selectable.some(item => item.marked));

      const generating = toGenerate();
      generateBtn.textContent = t('scan_generate', { n: generating.length, m: makeBatches(generating).length });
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
      if (needsCard(item)) {
        // Misread words can be corrected before spending a request on them
        const input = document.createElement('input');
        input.type = 'text';
        input.value = item.word;
        input.disabled = !!progress;
        input.addEventListener('input', () => {
          item.word = input.value;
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
      if (item.status === 'done') {
        const openBtn = element('button', 'scan-link-btn', t('scan_status_done'));
        openBtn.type = 'button';
        openBtn.addEventListener('click', () => openItem(item));
        row.append(openBtn);
      } else if (item.status !== 'new') {
        row.append(element('span', `scan-item-status ${item.status}`, t(`scan_status_${item.status}`)));
      } else if (item.marked) {
        row.append(element('span', 'scan-item-status', t('scan_marked')));
      }
      return row;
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

    async function scanFiles(files) {
      if (files.length === 0 || progress) return;
      if (!state.geminiConfigured) {
        app.showToast(t('toast_gemini_key_required'), 'warning');
        return;
      }

      const sourceLang = app.getSourceLang();
      const known = new Set(items.map(item => `${item.sourceLang}\n${item.word.trim().toLowerCase()}`));
      let found = 0;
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
            const entries = await app.callGemini('scan', { images, sourceLang });
            entries.forEach(entry => {
              const key = `${sourceLang}\n${entry.word.toLowerCase()}`;
              if (known.has(key)) return;
              known.add(key);
              items.push({ ...entry, sourceLang, checked: true, status: 'new', data: null });
              found++;
            });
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
      app.showToast(found ? t('toast_scan_found', { n: found }) : t('toast_scan_no_new'), found ? 'success' : 'info');
      if (found) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    async function generateCards() {
      const targets = toGenerate();
      if (targets.length === 0 || progress) return;
      if (!state.geminiConfigured) {
        app.showToast(t('toast_gemini_key_required'), 'warning');
        return;
      }

      const targetLang = app.getTargetLang();
      let done = 0;
      let failed = 0;
      let lastError = null;

      await run('scan_generating', targets.length, true, async setProgress => {
        let processed = 0;
        for (const batch of makeBatches(targets)) {
          if (stopRequested) break;
          setProgress(Math.min(processed + batch.length, targets.length));
          batch.forEach(item => { item.status = 'generating'; });
          render();
          try {
            const { sourceLang } = batch[0];
            const cards = await app.callGemini('generateBatch', {
              items: batch.map(({ word, meaning, example }) => ({ word, meaning, example })),
              sourceLang,
              targetLang,
              customFieldsList: app.getCustomFieldsList(sourceLang)
            });
            batch.forEach((item, index) => {
              if (cards[index]) {
                item.data = { ...cards[index], targetLang };
                item.status = 'done';
                done++;
              } else {
                item.status = 'error';
                failed++;
              }
            });
          } catch (error) {
            lastError = error;
            batch.forEach(item => { item.status = 'error'; });
            failed += batch.length;
          }
          processed += batch.length;
          update();
          // No point in sending the rest once the quota is used up
          if (lastError && app.isQuotaError(lastError)) break;
        }
      });

      if (lastError) app.showGeminiError(lastError);
      else if (failed) app.showToast(t('toast_scan_failed', { n: failed }), 'error');
      else if (done) app.showToast(t('toast_scan_generated', { n: done }), 'success');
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
              if (/duplicate/i.test(error.message)) {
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
      items.filter(item => !isFinished(item)).forEach(item => { item.checked = selectAll.checked; });
      update();
    });
    markedBtn.addEventListener('click', () => {
      items.filter(item => !isFinished(item)).forEach(item => { item.checked = item.marked; });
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
