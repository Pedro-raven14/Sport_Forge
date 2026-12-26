import { useEffect, useRef, useState } from 'react'

/* Couleurs et diamètres des disques olympiques, par côté */
const DISQUES = { 25: ['rouge', 100], 20: ['bleu', 100], 15: ['jaune', 88], 10: ['vert', 76], 5: ['blanc', 54], 2.5: ['noir', 44] }

const ETAPES = [
  { sem: 1, kg: 20, note: 'La barre à vide. On apprend le geste, on ne compte pas les kilos.' },
  { sem: 3, kg: 40, note: 'Le mouvement est propre. On ajoute les premiers disques.' },
  { sem: 5, kg: 50, note: 'Deux séances par semaine, et le corps commence à suivre.' },
  { sem: 7, kg: 65, note: 'On alterne semaines lourdes et semaines légères.' },
  { sem: 9, kg: 80, note: 'Ce qui était un maximum devient un échauffement.' },
  { sem: 12, kg: 100, note: 'Trois chiffres. Et surtout, un dos qui tient.' },
]

function charger(total) {
  let reste = (total - 20) / 2
  const pile = []
  for (const p of [25, 20, 15, 10, 5, 2.5]) while (reste >= p) { pile.push(p); reste -= p }
  return pile
}

function Disques({ pile, cote }) {
  return (
    <span className={`cote ${cote}`}>
      {pile.map((p, i) => (
        <span key={`${p}-${i}`} className={`disque ${DISQUES[p][0]}`} style={{ height: `${DISQUES[p][1]}%` }}>
          {p >= 10 && p}
        </span>
      ))}
    </span>
  )
}

export default function Barre() {
  const calme = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const [i, setI] = useState(calme ? ETAPES.length - 1 : 0)
  const bloc = useRef(null)
  const demo = useRef(null)
  const arreter = () => clearInterval(demo.current)

  /* La barre se charge toute seule quand elle arrive à l’écran, sauf si le visiteur prend la main. */
  useEffect(() => {
    if (calme) return
    const vigie = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      vigie.disconnect()
      demo.current = setInterval(() => setI((n) => {
        if (n >= ETAPES.length - 1) { clearInterval(demo.current); return n }
        return n + 1
      }), 650)
    }, { threshold: 0.5 })
    vigie.observe(bloc.current)
    return () => { vigie.disconnect(); clearInterval(demo.current) }
  }, [calme])

  const { sem, kg, note } = ETAPES[i]
  const pile = charger(kg)
  return (
    <div className="barre-bloc" ref={bloc} onPointerDown={arreter} onKeyDown={arreter}>
      <div className="barre" aria-hidden="true">
        <Disques pile={pile} cote="gauche" />
        <span className="tige" />
        <Disques pile={pile} cote="droite" />
      </div>
      <div className="barre-info">
        <p className="barre-kg">{kg} kg <span>semaine {sem}</span></p>
        <p>{note}</p>
        <label>
          Semaine du programme
          <input type="range" min="0" max={ETAPES.length - 1} value={i} onChange={(e) => { arreter(); setI(Number(e.target.value)) }} aria-valuetext={`Semaine ${sem}, ${kg} kilos`} />
        </label>
        <p className="note">Exemple illustratif au squat. La vraie progression dépend de chacun.</p>
      </div>
    </div>
  )
}
