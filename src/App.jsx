import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Barre from './components/Barre'
import Contact from './components/Contact'
import Photo from './components/Photo'
import { immediat } from './immediat'
import { useApparition } from './useApparition'

const LIENS = [
  ['#programmes', 'Programmes'],
  ['#coach', 'Le coach'],
  ['#studio', 'Le studio'],
  ['#questions', 'Questions'],
]

const PROGRAMMES = [
  { nom: 'Remise en forme', c: 'vert', texte: 'Reprendre le sport en douceur, et ne plus s’arrêter.', rythme: '8 semaines, 2 séances par semaine', prix: '160 000 FCFA', points: ['Programme personnalisé', 'Accès au studio', 'Conseils nutrition'] },
  { nom: 'Force et performance', c: 'rouge', texte: 'Gagner en force, en puissance et en technique.', rythme: '12 semaines, 2 à 3 séances par semaine', prix: '195 000 FCFA', points: ['Programme personnalisé', 'Accès au studio', 'Suivi et ajustements chaque semaine'] },
  { nom: 'Mobilité et posture', c: 'bleu', texte: 'Soulager les tensions, bouger mieux, éviter la blessure.', rythme: '6 semaines, 2 séances par semaine', prix: null, points: ['Bilan postural', 'Routines à refaire chez toi', 'Accès au studio'] },
]

const AVIS = [
  { q: 'Je ne savais même pas que mon corps pouvait faire ça. Chaque séance a un sens.', n: 'Kofi, 29 ans', r: 'De 0 à 10 tractions en 6 mois' },
  { q: 'Alex ne m’a jamais lâchée, même les jours où j’avais envie de tout arrêter.', n: 'Camille, 34 ans', r: '8 kg de moins en 4 mois' },
  { q: 'Plus de deux ans de douleurs dorsales. En huit semaines, elles ont presque disparu.', n: 'Sophie, 41 ans', r: 'Un dos qui ne bloque plus' },
]

const QUESTIONS = [
  ['Je suis débutant complet, c’est fait pour moi ?', 'Oui. 60 % des personnes que j’accompagne n’avaient jamais mis les pieds dans une salle. On part de zéro, sans jugement.'],
  ['Combien de temps par semaine ?', 'Deux séances d’une heure au minimum. C’est le seuil pour progresser durablement. Au-delà, on s’adapte à ton emploi du temps.'],
  ['Où se déroulent les séances ?', 'Au studio, quartier Haie Vive à Cotonou, ou en extérieur selon la saison. Certains programmes se suivent à distance.'],
  ['Et si je dois annuler une séance ?', 'L’annulation est gratuite jusqu’à 24 heures avant. On reste souples, tout en gardant le cap.'],
]

export default function App() {
  const [ouvert, setOuvert] = useState(false)
  const [objectif, setObjectif] = useState('Remise en forme')
  const fermer = () => setOuvert(false)
  useApparition()

  return (
    <>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <header className="header">
        <div className="wrap header-in">
          <a href="#" className="logo" onClick={fermer}>Forge</a>
          <button className="burger" aria-expanded={ouvert} aria-controls="nav" aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} {...immediat(() => setOuvert((o) => !o))}>
            {ouvert ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={ouvert ? 'nav open' : 'nav'}>
            {LIENS.map(([h, l]) => <a key={h} href={h} onClick={fermer}>{l}</a>)}
            <a href="#contact" className="btn" onClick={fermer}>Bilan offert</a>
          </nav>
        </div>
      </header>

      <main id="contenu">
        <section className="hero">
          <div className="wrap hero-txt">
            <h1><span className="ligne"><span>Plus fort.</span></span> <span className="ligne"><span>Plus longtemps.</span></span></h1>
            <div>
              <p>Coaching individuel à Cotonou. Force, mobilité, remise en forme : un plan construit pour toi, et quelqu’un pour le tenir avec toi.</p>
              <div className="actions">
                <a href="#contact" className="btn">Réserver mon bilan offert</a>
                <a href="#programmes" className="lien">Voir les programmes</a>
              </div>
            </div>
          </div>
          <div className="hero-img">
            <Photo nom="hero" sizes="(min-width: 901px) 100vw, 160vw" alt="Un homme soulève une kettlebell dans le studio" prioritaire />
            <span className="bandes" aria-hidden="true"><i className="rouge" /><i className="bleu" /><i className="jaune" /><i className="vert" /></span>
          </div>
        </section>

        <section className="wrap bloc">
          <div className="tete">
            <h2>Un disque après l’autre</h2>
            <p>Personne ne commence à 100 kg. On part de là où tu es, on ajoute ce que ton corps accepte, et on recommence la semaine suivante.</p>
          </div>
          <Barre />
        </section>

        <section id="programmes" className="wrap bloc">
          <div className="tete">
            <h2>Trois programmes</h2>
            <p>Tous commencent par un bilan offert de 45 minutes.</p>
          </div>
          <div className="programmes" data-anim>
            {PROGRAMMES.map((p) => (
              <article key={p.nom} className={p.c}>
                <h3>{p.nom}</h3>
                <p>{p.texte}</p>
                <p className="rythme">{p.rythme}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <p className="prix">{p.prix ? <>{p.prix}<span> par mois</span></> : 'Sur devis'}</p>
                <a href="#contact" className="btn" onClick={() => setObjectif(p.nom)}>Choisir ce programme</a>
              </article>
            ))}
          </div>
        </section>

        <section id="coach" className="coach">
          <Photo nom="coach" alt="Alex Rivière, bras croisés, souriant" sizes="(min-width: 901px) 45vw, 100vw" data-anim />
          <div>
            <h2>Salut, moi c’est Alex</h2>
            <p>Je suis coach depuis dix ans. J’ai accompagné des cadres surmenés, des parents débordés, des gens persuadés que le sport n’était pas pour eux.</p>
            <p>Pas de programme miracle, pas de régime à la mode. Du travail intelligent, adapté à ton corps et à ta vie.</p>
            <ul className="diplomes">
              <li>BPJEPS Activités de la forme</li>
              <li>Certifié FMS</li>
              <li>CQP Préparation physique</li>
              <li>DU Nutrition sportive</li>
            </ul>
          </div>
        </section>

        <section className="wrap bloc">
          <h2>Ce qu’ils ont soulevé</h2>
          <div className="avis" data-anim>
            {AVIS.map((a) => (
              <figure key={a.n}>
                <p className="resultat">{a.r}</p>
                <blockquote>«&nbsp;{a.q}&nbsp;»</blockquote>
                <figcaption>{a.n}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="studio" className="studio">
          <div className="wrap tete">
            <h2>Le studio, à Haie Vive</h2>
            <p>Ouvert du lundi au samedi, de 7 h à 21 h. Jamais plus de quelques personnes en même temps.</p>
          </div>
          <div className="photos" data-anim>
            <Photo nom="studio" alt="La salle, parquet et lumière naturelle" sizes="(min-width: 901px) 67vw, 100vw" />
            <Photo nom="exterior" alt="La façade du studio au coucher du soleil, entre les palmiers" sizes="(min-width: 901px) 34vw, 50vw" />
            <Photo nom="kettlebell" alt="Mains couvertes de magnésie sur une kettlebell" sizes="(min-width: 901px) 34vw, 50vw" />
            <Photo nom="coaching" alt="Alex corrige un squat pendant une séance" sizes="(min-width: 901px) 34vw, 50vw" />
            <Photo nom="stretch" alt="Étirement au sol dans la lumière du matin" sizes="(min-width: 901px) 34vw, 50vw" />
          </div>
        </section>

        <section id="questions" className="wrap bloc duo">
          <h2>Avant de te lancer</h2>
          <div className="faq">
            {QUESTIONS.map(([q, r], i) => (
              <details key={q} name="faq" open={i === 0}><summary>{q}</summary><p>{r}</p></details>
            ))}
          </div>
        </section>

        <Contact objectif={objectif} setObjectif={setObjectif} />
      </main>

      <footer className="footer">
        <div className="wrap">
          <p className="footer-mark" aria-hidden="true">Forge</p>
          <div className="footer-legal">
            <span>Quartier Haie Vive, Cotonou, Bénin</span>
            <span>Site fictif, réalisé pour un portfolio. Le studio, le coach, les avis, les prix et les coordonnées sont inventés.</span>
            <a href="https://pedro-akpaoka.vercel.app">Voir le portfolio</a>
          </div>
        </div>
      </footer>
    </>
  )
}
