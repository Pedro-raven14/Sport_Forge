import FLOUS from '../flous.json'
import { photo } from '../photos'

/* Un flou de 20 px, inclus dans le code, tient la place jusqu’à l’arrivée de la photo. */
export default function Photo({ nom, alt, sizes = '100vw', className = '', prioritaire = false, ...reste }) {
  const { url, l, h, srcSet } = photo(nom)
  return (
    <span className={`photo ${className}`} {...reste}>
      <img
        srcSet={srcSet}
        sizes={sizes}
        width={l}
        height={h}
        alt={alt}
        decoding="async"
        loading={prioritaire ? 'eager' : 'lazy'}
        fetchPriority={prioritaire ? 'high' : undefined}
        src={url}
        style={{ backgroundImage: `url(${FLOUS[nom]})` }}
      />
    </span>
  )
}
