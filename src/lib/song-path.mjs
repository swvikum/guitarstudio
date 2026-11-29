/** @param {string} id */
export function songPath(id) {
  return `/songs/${encodeURIComponent(id)}/`;
}

/** @param {{id: string}[]} songs */
export function songStaticParams(songs) {
  const ids = new Set();
  return songs.map(({ id }) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) {
      throw new Error(`Invalid or duplicate song ID: ${id}`);
    }
    ids.add(id);
    return { id };
  });
}
