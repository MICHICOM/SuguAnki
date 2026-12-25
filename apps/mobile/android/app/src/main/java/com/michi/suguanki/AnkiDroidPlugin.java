package com.michi.suguanki;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.net.Uri;
import com.getcapacitor.JSObject;
import com.getcapacitor.JSArray;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.PermissionState;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import android.text.TextUtils;
import android.util.Log;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CapacitorPlugin(
    name = "AnkiDroid",
    permissions = {
        @Permission(
            strings = {"com.ichi2.anki.permission.READ_WRITE_DATABASE"},
            alias = "database"
        )
    }
)
public class AnkiDroidPlugin extends Plugin {

    private static final String AUTHORITY = "com.ichi2.anki.flashcards";
    private static final Uri AUTHORITY_URI = Uri.parse("content://" + AUTHORITY);
    
    private static final Uri DECKS_URI = Uri.withAppendedPath(AUTHORITY_URI, "decks");
    private static final Uri MODELS_URI = Uri.withAppendedPath(AUTHORITY_URI, "models");
    private static final Uri NOTES_URI = Uri.withAppendedPath(AUTHORITY_URI, "notes");

    // Separates fields and field names in AnkiDroid's API
    private static final String FIELD_SEPARATOR = "\u001f";

    @PluginMethod
    public void checkPermission(PluginCall call) {
        JSObject ret = new JSObject();
        boolean hasPermission = getPermissionState("database") == PermissionState.GRANTED;
        ret.put("granted", hasPermission);
        ret.put("installed", isAnkiDroidInstalled());
        call.resolve(ret);
    }

    private boolean isAnkiDroidInstalled() {
        try {
            getContext().getPackageManager().getPackageInfo("com.ichi2.anki", 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            requestPermissionForAlias("database", call, "permissionCallback");
        } else {
            JSObject ret = new JSObject();
            ret.put("granted", true);
            call.resolve(ret);
        }
    }

    @PermissionCallback
    private void permissionCallback(PluginCall call) {
        JSObject ret = new JSObject();
        boolean hasPermission = getPermissionState("database") == PermissionState.GRANTED;
        ret.put("granted", hasPermission);
        call.resolve(ret);
    }

    @PluginMethod
    public void getDecks(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        try {
            ContentResolver resolver = getContext().getContentResolver();
            Cursor cursor = resolver.query(DECKS_URI, new String[]{"deck_id", "deck_name"}, null, null, null);
            
            JSArray jsArray = new JSArray();
            if (cursor != null) {
                while (cursor.moveToNext()) {
                    int nameIndex = cursor.getColumnIndex("deck_name");
                    if (nameIndex != -1) {
                        jsArray.put(cursor.getString(nameIndex));
                    }
                }
                cursor.close();
            }
            
            JSObject ret = new JSObject();
            ret.put("decks", jsArray);
            call.resolve(ret);
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid's Advanced Settings.");
        } catch (Exception e) {
            call.reject("Failed to get decks: " + e.getMessage());
        }
    }

    @PluginMethod
    public void createDeck(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        String deckName = call.getString("deckName");
        if (deckName == null || deckName.trim().isEmpty()) {
            call.reject("deckName is required");
            return;
        }

        try {
            // An existing deck counts as success, like AnkiConnect's createDeck
            if (getOrCreateDeckId(getContext().getContentResolver(), deckName) == -1) {
                call.reject("Failed to create deck");
                return;
            }
            call.resolve();
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to create deck: " + e.getMessage());
        }
    }

    /** Returns the names of all note types. */
    @PluginMethod
    public void getNoteTypes(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        try {
            JSArray names = new JSArray();
            for (NoteType noteType : queryNoteTypes(getContext().getContentResolver())) {
                names.put(noteType.name);
            }
            JSObject ret = new JSObject();
            ret.put("noteTypes", names);
            call.resolve(ret);
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to get note types: " + e.getMessage());
        }
    }

    /** Creates a note type. templates: [{ Name, Front, Back }] */
    @PluginMethod
    public void createNoteType(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        String name = call.getString("name");
        String css = call.getString("css");
        JSArray fields = call.getArray("fields");
        JSArray templates = call.getArray("templates");
        if (name == null || css == null || fields == null || templates == null) {
            call.reject("name, css, fields and templates are required");
            return;
        }

        try {
            ContentResolver resolver = getContext().getContentResolver();
            ContentValues values = new ContentValues();
            values.put("name", name);
            values.put("field_names", TextUtils.join(FIELD_SEPARATOR, fields.toList()));
            values.put("num_cards", templates.length());
            values.put("css", css);
            Uri noteTypeUri = resolver.insert(MODELS_URI, values);
            if (noteTypeUri == null) {
                call.reject("Failed to create note type");
                return;
            }

            // AnkiDroid has created placeholder templates
            for (int i = 0; i < templates.length(); i++) {
                JSONObject template = templates.getJSONObject(i);
                ContentValues templateValues = new ContentValues();
                templateValues.put("card_template_name", template.getString("Name"));
                templateValues.put("question_format", template.getString("Front"));
                templateValues.put("answer_format", template.getString("Back"));
                Uri templateUri = noteTypeUri.buildUpon().appendPath("templates").appendPath(String.valueOf(i)).build();
                resolver.update(templateUri, templateValues, null, null);
            }
            call.resolve();
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to create note type: " + e.getMessage());
        }
    }

    /** Changes the design of all cards of a note type. */
    @PluginMethod
    public void updateNoteTypeCss(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        String name = call.getString("name");
        String css = call.getString("css");
        if (name == null || css == null) {
            call.reject("name and css are required");
            return;
        }

        try {
            ContentResolver resolver = getContext().getContentResolver();
            NoteType noteType = findNoteType(resolver, name);
            if (noteType == null) {
                call.reject("Note type not found in AnkiDroid: " + name);
                return;
            }
            ContentValues values = new ContentValues();
            values.put("css", css);
            resolver.update(Uri.withAppendedPath(MODELS_URI, String.valueOf(noteType.id)), values, null, null);
            call.resolve();
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to update note type: " + e.getMessage());
        }
    }

    @PluginMethod
    public void addNote(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        String deckName = call.getString("deckName");
        String noteTypeName = call.getString("noteType");
        JSObject fieldsObj = call.getObject("fields");
        
        if (deckName == null || noteTypeName == null || fieldsObj == null) {
            call.reject("deckName, noteType and fields are required");
            return;
        }

        try {
            ContentResolver resolver = getContext().getContentResolver();
            
            // 1. Get or Create Deck
            long deckId = getOrCreateDeckId(resolver, deckName);
            if (deckId == -1) {
                call.reject("Failed to get or create deck ID");
                return;
            }

            // 2. Get the note type
            NoteType noteType = findNoteType(resolver, noteTypeName);
            if (noteType == null) {
                call.reject("Note type not found in AnkiDroid: " + noteTypeName);
                return;
            }

            // 3. Insert Note. AnkiDroid takes the fields in the order of the note type, in which
            // the user may have moved, added or removed some.
            StringBuilder flds = new StringBuilder();
            for (int i = 0; i < noteType.fieldNames.length; i++) {
                if (i > 0) flds.append(FIELD_SEPARATOR);
                flds.append(fieldsObj.optString(noteType.fieldNames[i], ""));
            }

            ContentValues noteValues = new ContentValues();
            noteValues.put("mid", noteType.id);
            noteValues.put("tags", "SuguAnki");
            noteValues.put("flds", flds.toString());
            
            Log.i("SuguAnki", "Attempting to insert note for Deck ID: " + deckId + ", Model ID: " + noteType.id);

            Uri newNoteUri = resolver.insert(NOTES_URI, noteValues);
            if (newNoteUri != null) {
                int cardsGenerated = 0;
                try {
                    Uri cardsUri = Uri.withAppendedPath(newNoteUri, "cards");
                    Cursor cardsCursor = resolver.query(cardsUri, null, null, null, null);
                    if (cardsCursor != null) {
                        while (cardsCursor.moveToNext()) {
                            int ordIndex = cardsCursor.getColumnIndex("ord");
                            if (ordIndex != -1) {
                                String ord = cardsCursor.getString(ordIndex);
                                Uri cardUri = Uri.withAppendedPath(cardsUri, ord);
                                ContentValues cardValues = new ContentValues();
                                cardValues.put("deck_id", deckId);
                                resolver.update(cardUri, cardValues, null, null);
                                cardsGenerated++;
                            }
                        }
                        cardsCursor.close();
                    }
                } catch (Exception e) {
                    e.printStackTrace();
                }

                JSObject ret = new JSObject();
                ret.put("noteId", newNoteUri.getLastPathSegment());
                ret.put("cardsGenerated", cardsGenerated);
                Log.i("SuguAnki", "Successfully generated " + cardsGenerated + " cards for Note ID " + newNoteUri.getLastPathSegment());
                call.resolve(ret);
            } else {
                call.reject("Failed to insert note");
            }
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to add note: " + e.getMessage());
        }
    }

    /** Returns the fields ({ name: value }) of every note matching a search in Anki's browser syntax. */
    @PluginMethod
    public void findNotes(PluginCall call) {
        if (getPermissionState("database") != PermissionState.GRANTED) {
            call.reject("Permission denied. Database access is required.");
            return;
        }

        String query = call.getString("query");
        if (query == null || query.trim().isEmpty()) {
            call.reject("query is required");
            return;
        }

        // AnkiDroid takes the search text as the selection, and returns null if nothing matches
        ContentResolver resolver = getContext().getContentResolver();
        try (Cursor cursor = resolver.query(NOTES_URI, new String[]{"_id", "mid", "flds"}, query, null, null)) {
            JSArray notes = new JSArray();
            if (cursor != null && cursor.getCount() > 0) {
                Map<Long, String[]> fieldNames = new HashMap<>();
                for (NoteType noteType : queryNoteTypes(resolver)) {
                    fieldNames.put(noteType.id, noteType.fieldNames);
                }
                int noteTypeIndex = cursor.getColumnIndexOrThrow("mid");
                int fieldsIndex = cursor.getColumnIndexOrThrow("flds");
                while (cursor.moveToNext()) {
                    String[] names = fieldNames.get(cursor.getLong(noteTypeIndex));
                    if (names == null) continue;
                    String[] values = cursor.getString(fieldsIndex).split(FIELD_SEPARATOR, -1);
                    JSObject note = new JSObject();
                    for (int i = 0; i < Math.min(names.length, values.length); i++) {
                        note.put(names[i], values[i]);
                    }
                    notes.put(note);
                }
            }
            JSObject ret = new JSObject();
            ret.put("notes", notes);
            call.resolve(ret);
        } catch (SecurityException se) {
            call.reject("Security Exception: Please ensure 'AnkiDroid API を有効にする' is turned ON in AnkiDroid.");
        } catch (Exception e) {
            call.reject("Failed to search notes: " + e.getMessage());
        }
    }

    private long getOrCreateDeckId(ContentResolver resolver, String deckName) {
        long deckId = getDeckId(resolver, deckName);
        if (deckId != -1) return deckId;

        ContentValues values = new ContentValues();
        // Column name defined by AnkiDroid's API (FlashCardsContract.Deck.DECK_NAME)
        values.put("deck_name", deckName);
        Uri newDeckUri = resolver.insert(DECKS_URI, values);
        return newDeckUri != null ? Long.parseLong(newDeckUri.getLastPathSegment()) : -1;
    }

    private long getDeckId(ContentResolver resolver, String deckName) {
        Cursor cursor = resolver.query(DECKS_URI, new String[]{"deck_id", "deck_name"}, null, null, null);
        long id = -1;
        if (cursor != null) {
            while (cursor.moveToNext()) {
                int nameIndex = cursor.getColumnIndex("deck_name");
                if (nameIndex != -1) {
                    String name = cursor.getString(nameIndex);
                    if (deckName.equals(name)) {
                        int idIndex = cursor.getColumnIndex("deck_id");
                        if (idIndex != -1) {
                            id = cursor.getLong(idIndex);
                            break;
                        }
                    }
                }
            }
            cursor.close();
        }
        return id;
    }

    private static class NoteType {
        long id;
        String name;
        String[] fieldNames;
    }

    private List<NoteType> queryNoteTypes(ContentResolver resolver) {
        List<NoteType> noteTypes = new ArrayList<>();
        try (Cursor cursor = resolver.query(MODELS_URI, new String[]{"_id", "name", "field_names"}, null, null, null)) {
            while (cursor != null && cursor.moveToNext()) {
                NoteType noteType = new NoteType();
                noteType.id = cursor.getLong(cursor.getColumnIndexOrThrow("_id"));
                noteType.name = cursor.getString(cursor.getColumnIndexOrThrow("name"));
                noteType.fieldNames = cursor.getString(cursor.getColumnIndexOrThrow("field_names")).split(FIELD_SEPARATOR, -1);
                noteTypes.add(noteType);
            }
        }
        return noteTypes;
    }

    /** Returns null if there is no such note type. */
    private NoteType findNoteType(ContentResolver resolver, String name) {
        for (NoteType noteType : queryNoteTypes(resolver)) {
            if (noteType.name.equals(name)) return noteType;
        }
        return null;
    }
}
