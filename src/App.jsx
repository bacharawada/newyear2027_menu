import { useEffect, useState } from 'react'
import { menu } from './menu.js'
import { LARGE, useSoiree } from './useSoiree.js'
import Piece from './Piece.jsx'

const images = import.meta.glob('./plats/*.webp', { eager: true, import: 'default' })
const pieces = menu.services.flatMap((service) => service.plats.map((plat) => ({ ...plat, famille: service.id })))
const rang = new Map(pieces.map((piece, index) => [piece.id, index]))
const deuxChiffres = (nombre) => String(nombre).padStart(2, '0')
const TENUE_MS = 7000
// Le millésime s'affiche à part, en grand, sous le vœu : on le retire de la phrase pour ne pas le dire deux fois.
const voeu = menu.final.replace(menu.annee, '').trim()

export default function App() {
  const { parcours, actif, estAuFinal, estCouche, allerA } = useSoiree(pieces.length)
  const [estAutomatique, setEstAutomatique] = useState(() => new URLSearchParams(window.location.search).has('ecran'))
  const tenue = pieces[actif]

  // Mode écran : chaque pièce reste au centre quelques secondes, puis le fil avance.
  // Après la dernière vient le final, puis retour net à la première : le fil ne se rembobine jamais à l'écran.
  useEffect(() => {
    if (!estAutomatique) return undefined
    const suite = estAuFinal ? () => allerA(0, true) : () => allerA(actif + 1)
    const minuterie = setTimeout(suite, TENUE_MS)
    return () => clearTimeout(minuterie)
  }, [estAutomatique, actif, estAuFinal, allerA])

  const versFamille = (evenement, service) => {
    if (!matchMedia(LARGE).matches) return
    evenement.preventDefault()
    allerA(rang.get(service.plats[0].id))
  }

  return (
    <div className="page">
      <div className="parcours" ref={parcours} style={{ '--n': pieces.length }}>
        <div className="scene">
          <header className="entete">
            <h1>
              <span className="titre">{menu.titre}</span> <span className="lecteur">{menu.annee}</span>
              <span className="millesime" aria-hidden="true">
                <span>{menu.annee.slice(0, 2)}</span>
                <span>{menu.annee.slice(2)}</span>
              </span>
            </h1>
            {menu.brouillon && <p className="brouillon">{menu.brouillon}</p>}
            <button
              type="button"
              className="ecran"
              aria-pressed={estAutomatique}
              onClick={() => setEstAutomatique((valeur) => !valeur)}
            >
              Défilement automatique
            </button>
          </header>

          <nav className="familles" aria-label="Familles de bouchées">
            {menu.services.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                aria-current={estCouche && tenue.famille === service.id ? 'true' : undefined}
                onClick={(evenement) => versFamille(evenement, service)}
              >
                {service.nom}
              </a>
            ))}
          </nav>

          <main className="vitrine">
            <div className="fil">
              {menu.services.map((service) => (
                <section key={service.id} id={service.id} aria-labelledby={`${service.id}-titre`}>
                  <h2 id={`${service.id}-titre`}>{service.nom}</h2>
                  <ul>
                    {service.plats.map((plat) => (
                      <Piece
                        key={plat.id}
                        plat={plat}
                        index={rang.get(plat.id)}
                        image={images[`./plats/${plat.id}.webp`]}
                        surClic={() => allerA(rang.get(plat.id))}
                      />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </main>

          <div className="cartel" aria-hidden="true" key={tenue.id}>
            <p className="nom">{tenue.nom}</p>
            {tenue.description && <p className="composition">{tenue.description}</p>}
          </div>
          <p className="compte" aria-hidden="true">
            <span>{deuxChiffres(actif + 1)}</span> / {deuxChiffres(pieces.length)}
          </p>
        </div>
      </div>

      <footer className="minuit">
        <p className="voeu">{voeu}</p>
        <p className="millesime plein">{menu.annee}</p>
      </footer>
    </div>
  )
}
