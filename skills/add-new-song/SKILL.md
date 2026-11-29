---
name: add-new-song
description: Add real songs to the Lanka Chords songbook from a song link or user-provided chord sheet, with Sinhala text, transposable chords, categories, and scroll-friendly sections.
---

# Add new song

Use this skill when asked to add a song to the GuitarStudio app. Inspect the current song schema, player, and existing data before editing; do not assume they have remained unchanged.

## Source and song information

- For a screenshot or local image supplied by the user, inspect the actual image with an image-viewing tool, not just its filename. Read all visible sections, chords, capo instructions, key, artist and version. Zoom or crop if needed to distinguish chords and lyric alignment; ask for a clearer image or missing portion when essential details are unreadable. The user-provided image is source material for transcription; do not invent omitted text.
- Separate multiple columns and versions before transcribing: columns may not be in performance order, and an original arrangement may sit next to a cover. Use the version the user supplied or intended; do not mix its lyrics, chords, or instrumental bars with another version. Identify the arrangement in the song's artist or version information.
- Preserve the screenshot's chord-to-lyric positions, repeat marks, rests and bar order. Read chord rows against the text immediately below them. Convert romanized text to Sinhala without changing its meaning; keep uncertain words or chord placements flagged for review. Use the entire visible sheet, including ending and instrumental passages, and state when any part is cut off.
- Distinguish a capo's fret from transposition and the displayed chord shapes from sounding key. Store and visibly show capo instructions when supplied; if the app lacks support, make a small appropriate schema and UI change. Keep stored chord shapes consistent with the capo and avoid calling a shape the sounding original key. Test transposition with the capo information still visible.
- Open any supplied link to identify the title, artist, original key, beat, chord sequence, sections, and available category evidence. Preserve attribution and distinguish the page's arrangement or key from the original recording when uncertain. Do not infer that a URL grants permission to reproduce its text.
- Follow applicable copyright and source restrictions. Use full lyrics supplied by the user or otherwise available for the requested use. If only a link to restricted lyrics is provided, do not copy or transliterate the full lyrics from it. Ask the user to paste an authorized sheet; meanwhile, use permissible metadata or offer a link without implying the complete song was added.
- Use Sinhala Unicode for the title and lyrics, retaining a romanized title for search. Convert user-supplied romanized Sinhala carefully without translating or inventing words. Prefer a reliable Sinhala rendering when available; flag uncertain spellings or alignment for the user to review. Save files as UTF-8.
- Classify the song as Baila, Nonstop, Slow, Acoustic, or Party using the source, musical evidence, or the user's preference. Use Nonstop for a nonstop medley when appropriate. Genre and mood can overlap: choose the closest single category supported by the app; if ambiguous, identify the choice as an inference and invite correction. Do not assume a particular beat alone proves a genre.
- The current schema has Baila, Nonstop, Slow, and Acoustic but not Party. If Party is the best fit, add it to the `Song` category union and the library's category filters in `src/app/page.tsx`, and update any other category-dependent UI as needed. Do not silently label a Party song as another category just to fit the old schema.
- Never present guessed BPM, duration, key, or beat as verified. Check the current schema and UI for handling unknown values; if required, make a small appropriate change to represent missing metadata, or clearly label estimates. Report any uncertain details.

## Sheet and performance order

- Add a unique stable `id` in `src/data/songs.ts` or `src/data/additionalSongs.ts`, plus the title, romanized title, artist, category, original key, beat, and other fields required by the current schema. Avoid duplicate songs and IDs. Keep existing songs intact unless the user asks otherwise.
- Encode each chord inline immediately before the corresponding lyric, e.g. `[G]first words [D]next words`. Use chord markers such as `[F#]`, `[G7]`, or `[C/G]` that `src/lib/music.mjs` can transpose. Preserve chord changes and their lyric alignment; do not treat section names, bar lines, or repeat markers as chords. Write instrumental bars as readable chord-marked lines. Check chords-only mode as well as lyrics mode where possible.
- Arrange sections in the order a player will encounter them while scrolling. Repeat the full chorus after each verse when it is part of the arrangement, rather than relying on a distant chorus or a reference to scroll back. Place intro, interlude, and outro at their appropriate points. Preserve a reliable source or user-specified arrangement; if the actual order is not clear, use a sensible scroll-friendly order, state that it is an assumption, and allow correction. Do not invent lyrics or instrumental passages.
- When the image labels the same verse multiple times, preserve the shown repetitions without inventing a new verse. If only part of a different version is visible, do not append it to the selected version; report the limitation. If adding a repeat after a verse differs from the source, identify that as a scrolling convenience rather than verified performance order.
- Confirm that the player uses the original key and applies its existing transpose controls to every chord, including instrumental and repeated sections. Do not manually rewrite every key or transpose the stored lyrics.

## Check and report

- Run the relevant app checks from the repository root (at least `npm run typecheck` and appropriate existing tests), and inspect the running player if available. Check Sinhala rendering, song search and category filtering, chord alignment, transposition, repeated choruses, and the interlude in scroll order. If a check or browser is unavailable, report exactly what was and was not verified; do not claim a visual check from an HTTP response alone.
- Report the added song, category and key, any inferred arrangement or transliteration, unknown metadata, and verification results. Do not claim that an estimate or source arrangement is the original recording's verified metadata.
