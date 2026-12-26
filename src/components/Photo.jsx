/* Les fichiers s’appellent nom-LARGEURxHAUTEUR.webp : le navigateur prend la taille qui suffit à l’écran. */
const PHOTOS = {}
for (const [chemin, url] of Object.entries(import.meta.glob('../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' }))) {
  const [, nom, l, h] = chemin.match(/([^/]+)-(\d+)x(\d+)\.webp$/)
  ;(PHOTOS[nom] ??= []).push({ url, l: Number(l), h: Number(h) })
}
for (const tailles of Object.values(PHOTOS)) tailles.sort((a, b) => a.l - b.l)

export default function Photo({ nom, alt, sizes = '100vw', className = '', prioritaire = false, ...reste }) {
  const tailles = PHOTOS[nom]
  const { url, l, h } = tailles.at(-1)
  return (
    <span className={`photo ${className}`} {...reste}>
      <img
        srcSet={tailles.map((t) => `${t.url} ${t.l}w`).join(', ')}
        sizes={sizes}
        width={l}
        height={h}
        alt={alt}
        decoding="async"
        loading={prioritaire ? 'eager' : 'lazy'}
        fetchPriority={prioritaire ? 'high' : undefined}
        src={url}
      />
    </span>
  )
}
