import { useEffect } from 'react'

/* Marque chaque élément [data-anim] la première fois qu’il entre à l’écran. Le reste se passe en CSS. */
export function useApparition(page) {
  useEffect(() => {
    const vigie = new IntersectionObserver(
      (entrees) => entrees.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return
        target.dataset.vu = ''
        vigie.unobserve(target)
      }),
      { rootMargin: '0px 0px -12% 0px' },
    )
    document.querySelectorAll('[data-anim]:not([data-vu])').forEach((el) => vigie.observe(el))
    return () => vigie.disconnect()
  }, [page])
}
