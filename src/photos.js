/* Les fichiers s’appellent nom-LARGEURxHAUTEUR.webp : le navigateur prend la taille qui suffit à l’écran. */
const PHOTOS = {}
for (const [chemin, url] of Object.entries(import.meta.glob('./assets/photos/*.webp', { eager: true, query: '?url', import: 'default' }))) {
  const [, nom, l, h] = chemin.match(/([^/]+)-(\d+)x(\d+)\.webp$/)
  ;(PHOTOS[nom] ??= []).push({ url, l: Number(l), h: Number(h) })
}
for (const tailles of Object.values(PHOTOS)) tailles.sort((a, b) => a.l - b.l)

export function photo(nom) {
  const tailles = PHOTOS[nom]
  return { ...tailles.at(-1), srcSet: tailles.map((t) => `${t.url} ${t.l}w`).join(', ') }
}
