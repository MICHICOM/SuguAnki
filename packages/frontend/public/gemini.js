// Gemini request/response handling shared by the desktop backend (require) and
// the Android app (<script>), so both platforms use the same prompt and schema.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SuguAnkiGemini = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  // Available models (see https://ai.google.dev/gemini-api/docs/models)
  const VALID_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
  const DEFAULT_MODEL = 'gemini-3.5-flash-lite';
  // Model IDs used by older app versions that are deprecated on the Gemini API
  const LEGACY_MODEL_MAP = {
    'gemini-3.1-flash-lite': 'gemini-3.5-flash-lite',
    'gemini-2.5-flash': 'gemini-3.5-flash-lite',
    'gemini-3.5-flash': 'gemini-3.8-flash'
  };
  const GENDERS = ['masculine', 'feminine', 'neuter', 'none'];

  // Only known model IDs reach the URL (prevents injection)
  function resolveModel(model) {
    const requested = Object.prototype.hasOwnProperty.call(LEGACY_MODEL_MAP, model) ? LEGACY_MODEL_MAP[model] : model;
    return VALID_MODELS.includes(requested) ? requested : DEFAULT_MODEL;
  }

  function buildPayload({ word, sourceLang, targetLang, customFieldsList = [] }) {
    // "Auto-detect" is a UI value, not a language name: describe it for the prompt
    const promptSourceLang = sourceLang === 'Auto-detect' ? 'its original language (detect it automatically)' : sourceLang;

    let prompt = `Analyze the vocabulary word, phrase, or idiom: "${word.trim()}" in ${promptSourceLang}.
You must return the dictionary base form (原型) of the expression in ${promptSourceLang} (if it's an idiom or phrasal verb, return its standard base form, e.g., 'kick the bucket', 'look forward to'), its part of speech (品詞) in ${promptSourceLang} (e.g., Idiom, Phrasal Verb, Noun, Verb, etc.), its pronunciation (発音記号) in IPA format, its meaning in ${targetLang}, the core image/essence (コアイメージ) of the expression in ${targetLang} (keep it concise and clear), the etymology/word origin (語源) of the expression in ${targetLang} (explain prefixes, roots, or origin briefly. If it is a compound word (合成語), explicitly state so and briefly explain its parts. If not applicable or unknown, explicitly say in ${targetLang} that it is unknown and provide a very brief explanation. Do not output a single character or empty parentheses), and a helpful example sentence in ${promptSourceLang} with its translation in ${targetLang}. If the expression has conjugations, declensions, or plural forms, provide an HTML table showing them.`;

    const properties = {
      baseForm: {
        type: 'STRING',
        description: `The dictionary base form (原型) of the expression in ${promptSourceLang}. If it is an idiom or phrase, return its base form. Use standard capitalization rules of ${promptSourceLang} (e.g. in German, nouns MUST start with a capital letter like 'Haus', verbs lowercase like 'gehen'; in other languages like English, lowercase). Do NOT include the article in this field.`
      },
      partOfSpeech: {
        type: 'STRING',
        description: `The part of speech (品詞) of the word in ${promptSourceLang} (e.g., if ${promptSourceLang} is German, use Substantiv, Verb, etc.).`
      },
      pronunciation: {
        type: 'STRING',
        description: `The standard IPA pronunciation (発音記号) of the word in ${promptSourceLang}, without surrounding slashes or brackets.`
      },
      gender: {
        type: 'STRING',
        enum: GENDERS,
        description: "The grammatical gender of the word if applicable ('masculine', 'feminine', 'neuter', or 'none')."
      },
      article: {
        type: 'STRING',
        description: `The default singular definite article commonly learned with this word in ${promptSourceLang} (e.g., 'der', 'die', 'das' for German; 'le', 'la' for French; 'el', 'la' for Spanish). Leave empty if not applicable or not a noun.`
      },
      meaning: {
        type: 'STRING',
        description: `Concise meaning(s) (意味) of the word in ${targetLang}.`
      },
      coreImage: {
        type: 'STRING',
        description: `The core image (コアイメージ), essential nuance, or visual/mental image of the word in ${targetLang}. Keep it concise and clear.`
      },
      etymology: {
        type: 'STRING',
        description: `Brief etymology (語源) or word origin of the word in ${targetLang}. Explain prefix, roots, or origin concisely. If it is a compound word, state so. If not applicable or unknown, explicitly say in ${targetLang} that it is unknown and provide a brief explanation. Do NOT return just a single character, parenthesis, or symbol.`
      },
      inflectionTable: {
        type: 'STRING',
        description: 'If the word has conjugations, declensions, or plural forms, provide a simple HTML table showing them. Otherwise return an empty string.'
      },
      exampleSentence: {
        type: 'OBJECT',
        properties: {
          original: {
            type: 'STRING',
            description: `A natural example sentence in the source language (${promptSourceLang}) demonstrating the word's usage.`
          },
          translation: {
            type: 'STRING',
            description: `Translation of the example sentence in the target language (${targetLang}).`
          }
        },
        required: ['original', 'translation']
      }
    };

    const required = ['baseForm', 'partOfSpeech', 'pronunciation', 'gender', 'article', 'meaning', 'coreImage', 'etymology', 'inflectionTable', 'exampleSentence'];

    if (customFieldsList.length > 0) {
      prompt += `\nAdditionally, please extract and provide values for the following custom fields: ${customFieldsList.join(', ')}. IMPORTANT: If a field is not applicable to the word (e.g., past tense for a noun), you MUST return an empty string ("") as the value.`;
      properties.customFields = {
        type: 'ARRAY',
        description: 'Array of requested custom field values.',
        items: {
          type: 'OBJECT',
          properties: {
            fieldName: { type: 'STRING', description: 'Name of the requested custom field' },
            value: { type: 'STRING', description: `The value for the requested custom field in ${promptSourceLang} or ${targetLang} as appropriate. Leave as empty string "" if not applicable.` }
          },
          required: ['fieldName', 'value']
        }
      };
      required.push('customFields');
    }

    return {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        responseSchema: { type: 'OBJECT', properties, required }
      }
    };
  }

  // Extract the JSON object from a Gemini generateContent response
  function parseResponse(data) {
    const candidate = data && data.candidates && data.candidates[0];
    if (!candidate) {
      const blockReason = data && data.promptFeedback && data.promptFeedback.blockReason;
      throw new Error(blockReason ? `Gemini blocked the request (${blockReason})` : 'Invalid response structure from Gemini API');
    }
    const parts = (candidate.content && candidate.content.parts) || [];
    // Skip thought parts and join every text part
    const text = parts.filter(p => typeof p.text === 'string' && !p.thought).map(p => p.text).join('');
    if (!text) {
      throw new Error(`Gemini returned no content (finishReason: ${candidate.finishReason || 'unknown'})`);
    }
    let result;
    try {
      result = JSON.parse(text);
    } catch (e) {
      throw new Error(`Failed to parse Gemini response as JSON (finishReason: ${candidate.finishReason || 'unknown'})`);
    }
    return normalizeResult(result);
  }

  function normalizeResult(result) {
    if (!result || typeof result !== 'object') return result;
    // The card template adds its own slashes around the pronunciation
    if (typeof result.pronunciation === 'string') {
      result.pronunciation = result.pronunciation.trim().replace(/^[/[]+|[/\]]+$/g, '').trim();
    }
    const gender = String(result.gender || '').trim().toLowerCase();
    result.gender = GENDERS.includes(gender) ? gender : 'none';
    return result;
  }

  async function generate({ apiKey, model, word, sourceLang, targetLang, customFieldsList }) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${resolveModel(model)}:generateContent`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(buildPayload({ word, sourceLang, targetLang, customFieldsList }))
    });

    if (!response.ok) {
      const errText = await response.text();
      let detail = errText;
      try {
        const errJson = JSON.parse(errText);
        if (errJson.error && errJson.error.message) detail = errJson.error.message;
      } catch (e) { /* not JSON: keep raw text */ }
      throw new Error(`Gemini API returned HTTP ${response.status}: ${detail}`);
    }

    return parseResponse(await response.json());
  }

  return { DEFAULT_MODEL, LEGACY_MODEL_MAP, buildPayload, parseResponse, generate };
});
