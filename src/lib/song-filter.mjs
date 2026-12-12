/**
 * Apply the library and saved-song filters to one row per song.
 * @template {{id: string, title: string, romanized: string, artist: string, categories: readonly string[]}} T
 * @param {readonly T[]} songs
 * @param {{category: string, query: string, savedIds?: readonly string[]}} filters
 * @returns {T[]}
 */
export function filterSongs(songs, { category, query, savedIds }) {
  const search = query.trim().toLocaleLowerCase();
  const saved = savedIds ? new Set(savedIds) : undefined;
  return songs.filter(song =>
    (!saved || saved.has(song.id)) &&
    (category === 'All songs' || song.categories.includes(category)) &&
    `${song.title} ${song.romanized} ${song.artist}`.toLocaleLowerCase().includes(search)
  );
}
