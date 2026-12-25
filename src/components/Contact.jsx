import { useState } from 'react'

const OBJECTIFS = ['Remise en forme', 'Force et performance', 'Mobilité et posture', 'Je ne sais pas encore']

export default function Contact({ objectif, setObjectif }) {
  const [prenom, setPrenom] = useState('')
  const envoyer = (e) => {
    e.preventDefault()
    setPrenom(new FormData(e.currentTarget).get('prenom'))
  }
  return (
    <section id="contact" className="contact">
      <div className="wrap duo">
        <div>
          <h2>On commence par un bilan. Il est offert.</h2>
          <p>45 minutes au studio ou en visio. On teste ta force et ta mobilité, tu repars avec un avis clair, même si tu ne continues pas.</p>
          <p><a className="lien" href="mailto:hello@forge-cotonou.bj">hello@forge-cotonou.bj</a></p>
        </div>
        {prenom ? (
          <div className="form fini" role="status">
            <h3>Merci {prenom}</h3>
            <p>En conditions réelles, Alex te répondrait sous 24 heures. Ce site est une démonstration : aucune donnée n’a été envoyée.</p>
            <button className="btn" onClick={() => setPrenom('')}>Refaire une demande</button>
          </div>
        ) : (
          <form className="form" onSubmit={envoyer}>
            <label>Prénom<input name="prenom" required autoComplete="given-name" /></label>
            <label>Téléphone<input name="tel" type="tel" required placeholder="+229 01 00 00 00 00" autoComplete="tel" /></label>
            <label className="plein">Objectif
              <select name="objectif" value={objectif} onChange={(e) => setObjectif(e.target.value)}>
                {OBJECTIFS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="plein">Tes disponibilités (facultatif)<textarea name="dispo" rows="3" placeholder="Mardi et jeudi soir, samedi matin" /></label>
            <button className="btn plein">Réserver mon bilan</button>
          </form>
        )}
      </div>
    </section>
  )
}
