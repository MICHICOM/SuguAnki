const express = require('express');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');
// Shared with the Android app; shipped next to the backend in packaged builds too
const gemini = require('../frontend/public/gemini.js');

// Load environment variables
const envPath = process.env.ENV_FILE_PATH || path.join(__dirname, '.env');
dotenv.config({ path: envPath });

const app = express();
const PORT = process.env.PORT || 3000;
const ANKI_CONNECT_URL = process.env.ANKI_CONNECT_URL || 'http://127.0.0.1:8765';

// Request Logger Middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Reject requests whose Host header is not this machine (protects against DNS rebinding,
// where a malicious site resolves its own domain to 127.0.0.1 to reach this server)
const ALLOWED_HOSTS = new Set([`localhost:${PORT}`, `127.0.0.1:${PORT}`]);
app.use((req, res, next) => {
  if (!ALLOWED_HOSTS.has(req.headers.host)) {
    return res.status(403).json({ error: 'Forbidden host' });
  }
  next();
});

// Photos of pages need a larger body than every other endpoint
app.use('/api/scan', express.json({ limit: '15mb' }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

const http = require('http');

// Helper to call AnkiConnect
async function callAnkiConnect(action, params = {}) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ action, version: 6, params });
    const urlObj = new URL(ANKI_CONNECT_URL);
    
    const options = {
      hostname: urlObj.hostname,
      port: urlObj.port,
      path: urlObj.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const data = JSON.parse(body);
          if (data.error) {
            reject(new Error(data.error));
          } else {
            resolve(data.result);
          }
        } catch (e) {
          reject(new Error('Invalid JSON response from AnkiConnect'));
        }
      });
    });

    req.on('error', (error) => {
      console.error(`AnkiConnect Error (${action}):`, error.message);
      reject(new Error(`AnkiConnect connection failed. Please ensure Anki is running and AnkiConnect is installed. (Detail: ${error.message})`));
    });

    req.write(payload);
    req.end();
  });
}

// 1. Get configuration status
app.get('/api/config', (req, res) => {
  res.json({
    geminiConfigured: !!process.env.GEMINI_API_KEY,
    ankiConnectUrl: ANKI_CONNECT_URL,
  });
});

// 2. Set Gemini API Key (writes to .env file)
app.post('/api/config', (req, res) => {
  const { geminiApiKey } = req.body;
  if (typeof geminiApiKey !== 'string' || !geminiApiKey || geminiApiKey.trim() === '') {
    return res.status(400).json({ error: 'API key is required and must be a string' });
  }

  // Strip any newlines to prevent environment variable injection
  const sanitizedKey = geminiApiKey.replace(/\r?\n|\r/g, '');

  try {
    let envContent = '';

    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
    }

    // Replace or append GEMINI_API_KEY
    if (envContent.includes('GEMINI_API_KEY=')) {
      // Use a replacer function so "$" sequences in the key are not treated as patterns
      envContent = envContent.replace(/GEMINI_API_KEY=.*/, () => `GEMINI_API_KEY=${sanitizedKey}`);
    } else {
      envContent += `\nGEMINI_API_KEY=${sanitizedKey}\n`;
    }

    // Ensure PORT and ANKI_CONNECT_URL are set if not present
    if (!envContent.includes('PORT=')) {
      envContent += `PORT=${PORT}\n`;
    }
    if (!envContent.includes('ANKI_CONNECT_URL=')) {
      envContent += `ANKI_CONNECT_URL=${ANKI_CONNECT_URL}\n`;
    }

    fs.writeFileSync(envPath, envContent.trim() + '\n', 'utf8');
    process.env.GEMINI_API_KEY = sanitizedKey;

    res.json({ success: true, message: 'Gemini API Key saved successfully' });
  } catch (error) {
    console.error('Error saving configuration:', error);
    res.status(500).json({ error: 'Failed to write configuration file' });
  }
});

// Check a Gemini API key before saving it
app.post('/api/config/check', async (req, res) => {
  const { geminiApiKey, model } = req.body;
  if (typeof geminiApiKey !== 'string' || !geminiApiKey.trim()) {
    return res.status(400).json({ error: 'API key is required and must be a string' });
  }
  try {
    await gemini.checkKey({ apiKey: geminiApiKey.trim(), model });
    res.json({ success: true });
  } catch (error) {
    res.status(502).json({ error: error.message });
  }
});

// 3. Get Anki Connection Status & Decks
app.get('/api/anki/status', async (req, res) => {
  try {
    // Attempt to fetch decks as a connectivity check
    const decks = await callAnkiConnect('deckNames');
    res.json({ connected: true, decks });
  } catch (error) {
    res.json({ connected: false, error: error.message });
  }
});

// 4. Create Anki Deck
app.post('/api/anki/create-deck', async (req, res) => {
  const { deckName } = req.body;
  if (typeof deckName !== 'string' || !deckName) {
    return res.status(400).json({ error: 'Deck name is required and must be a string' });
  }
  try {
    const result = await callAnkiConnect('createDeck', { deck: deckName });
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. Gemini: one card, and vocabulary from a photographed page or a pasted text
// validate() returns the parameters for the Gemini call, or throws with a message for the client
function geminiRoute(call, validate) {
  return async (req, res) => {
    const { sourceLang = 'English', targetLang = 'Japanese', model = gemini.DEFAULT_MODEL, customFieldsList = [] } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(400).json({ error: 'Gemini API Key is not configured.' });
    }
    if (!Array.isArray(customFieldsList) || !customFieldsList.every(f => typeof f === 'string')) {
      return res.status(400).json({ error: 'customFieldsList must be an array of strings.' });
    }
    let params;
    try {
      params = validate(req.body);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }

    try {
      res.json(await call({ apiKey, model, sourceLang, targetLang, customFieldsList, ...params }));
    } catch (error) {
      console.error('Gemini API Error:', error.message);
      res.status(500).json({ error: `Gemini request failed. ${error.message}`, retryAfter: error.retryAfter });
    }
  };
}

const isNonEmptyString = value => typeof value === 'string' && value.trim() !== '';

app.post('/api/generate', geminiRoute(gemini.generate, ({ word, meaning, example, source }) => {
  if (!isNonEmptyString(word)) throw new Error('Word is required and must be a string.');
  return { word, meaning: String(meaning || ''), example: String(example || ''), source: source === 'text' ? 'text' : 'list' };
}));

const MAX_SCAN_IMAGES = 5; // the whole page and its four quarters (see scan.js)
const MAX_SCAN_TEXT = 3000; // characters (see scan.js)

app.post('/api/scan', geminiRoute(gemini.scan, ({ images, text, kind = 'auto' }) => {
  if (!gemini.SCAN_KINDS.includes(kind)) throw new Error('Unknown kind of page.');
  if (text !== undefined) {
    if (!isNonEmptyString(text) || text.length > MAX_SCAN_TEXT) throw new Error(`A text of up to ${MAX_SCAN_TEXT} characters is required.`);
    return { kind, text };
  }
  const isImage = image => !!image && gemini.IMAGE_MIME_TYPES.includes(image.mimeType) && isNonEmptyString(image.data);
  if (!Array.isArray(images) || images.length === 0 || images.length > MAX_SCAN_IMAGES || !images.every(isImage)) {
    throw new Error('JPEG, PNG or WebP images are required.');
  }
  return { kind, images: images.map(({ mimeType, data }) => ({ mimeType, data })) };
}));

// Words read from a page: dictionary forms, then difficulty
const MAX_WORDS = 200; // see scan.js

const validateWords = ({ items }) => {
  if (!Array.isArray(items) || items.length === 0 || items.length > MAX_WORDS || !items.every(item => item && isNonEmptyString(item.word))) {
    throw new Error(`Between 1 and ${MAX_WORDS} words are required.`);
  }
  return {
    items: items.map(({ word, meaning, example, source }) => ({
      word, meaning: String(meaning || ''), example: String(example || ''), source: source === 'text' ? 'text' : 'list'
    }))
  };
};

app.post('/api/normalize-words', geminiRoute(gemini.normalizeWords, validateWords));
app.post('/api/label-words', geminiRoute(gemini.labelWords, validateWords));

// 6. Add Note to Anki
app.post('/api/anki/add', async (req, res) => {
  const { deckName, modelName, fields, tags } = req.body;

  if (!deckName) {
    return res.status(400).json({ error: 'Deck name is required.' });
  }
  if (!fields || !fields.Front || !fields.Back) {
    return res.status(400).json({ error: 'Both Front and Back fields are required.' });
  }

  const noteParams = {
    note: {
      deckName,
      modelName: modelName || 'Basic',
      fields,
      options: {
        allowDuplicate: false,
      },
      tags: tags || ['SuguAnki']
    }
  };

  try {
    const result = await callAnkiConnect('addNote', noteParams);
    res.json({ success: true, noteId: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 7. Generic AnkiConnect Proxy
app.post('/api/anki/proxy', async (req, res) => {
  const { action, params } = req.body;
  if (!action) {
    return res.status(400).json({ error: 'Action is required.' });
  }
  try {
    const result = await callAnkiConnect(action, params);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start the server
const server = app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server is running at http://127.0.0.1:${PORT}`);
  // Notify the Electron parent process (if any) that the server is ready
  if (process.send) process.send({ type: 'ready', port: Number(PORT) });
});

server.on('error', (err) => {
  console.error('Failed to start server:', err.message);
  if (process.send) process.send({ type: 'error', code: err.code, message: err.message });
  process.exit(1);
});
