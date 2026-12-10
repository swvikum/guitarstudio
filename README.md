# GuitarStudio

A mobile-first guitar songbook built with Next.js, TypeScript, and React. Includes Sinhala chord sheets, semitone/key transposition, adjustable auto-scroll with a three-second countdown, a focused player, dark mode, font sizing, saved songs, and a reorderable non-stop set.

## Run

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. On phones, choose a song to open the player. On desktop, the library and player sit side by side.

## Checks

```sh
npm test
npm run typecheck
npm run build
```

The production build exports a static site into `out/`. Run `npm start` to preview the export at http://127.0.0.1:3000, or serve that folder with any static hosting provider.

## Adding songs

Add authorised sheets to `src/data/songs.ts`. Each song has a unique ID, Sinhala and romanized titles, artist, category, original key, beat, BPM, and sections. Lines use ChordPro-style inline markers, for example `[G]your original text [D]more text`. Chords appear above their corresponding lyric fragments and transpose without changing the words. Complex chord qualities and slash bass notes are supported.

Confirm permission before adding third-party lyrics or arrangements. Some BPM and duration values may be illustrative.

## Player behaviour

- Auto-scroll uses pixels per second, not microphone or beat detection. Touching, wheeling, or manually scrolling with keyboard controls pauses it. Switching songs, hiding the browser tab, or closing the mobile player also pauses it.
- **Keep display on** is a remembered player toggle that also works while scrolling is paused. The player releases its screen wake lock when it is hidden and requests it again when visible. Auto-scroll still requests a lock by default; availability depends on browser, device and HTTPS.
- At the end of a song, scrolling stops. Move to the next song in a set explicitly; it does not advance during a performance without input.
- Preferences, bookmarks, and the set list are stored in this browser's local storage. No account, backend, or cross-device sync is required. If writing storage fails, the app reports that changes last only for the session.
- Offline installation and cached songs are not part of this first version.
- Fonts are loaded from Google Fonts with system fallbacks. No audio or remote song API is used.

## Useful files

- `src/app/page.tsx`: library, player, controls, and local settings
- `src/app/globals.css`: responsive styling and themes
- `src/data/songs.ts`: song library and content types
- `src/lib/music.mjs`: chord transposition and line parsing
- `tests/music.test.mjs`: transposition and Sinhala alignment checks
