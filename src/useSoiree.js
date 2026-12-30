import { useCallback, useEffect, useRef, useState } from 'react'

// Au-delà de cette largeur, les pièces défilent sur un fil horizontal, une seule tenue au centre.
export const LARGE = '(min-width: 60rem) and (min-aspect-ratio: 4/3)'

const SUIVANT = ['ArrowRight', 'ArrowDown', 'PageDown', ' ']
const PRECEDENT = ['ArrowLeft', 'ArrowUp', 'PageUp']

const borner = (valeur, min, max) => Math.min(max, Math.max(min, valeur))
const sansAnimation = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Fait glisser le fil au défilement. `parcours` se pose sur le conteneur haut qui porte la scène collante :
// il reçoit `--p`, la position sur le fil (0 = première pièce, nombre - 1 = dernière).
// `estCouche` dit si le fil est horizontal : sur le fil vertical, aucune pièce n'est « en cours ».
// `allerA(nombre)` mène au final ; `allerA(index, true)` s'y rend d'un coup, sans faire défiler le fil.
export function useSoiree(nombre) {
  const parcours = useRef(null)
  const glisse = useRef(0)
  const [actif, setActif] = useState(0)
  const [estAuFinal, setEstAuFinal] = useState(false)
  const [estCouche, setEstCouche] = useState(false)

  const allerA = useCallback(
    (index, estDirect = false) => {
      const element = parcours.current
      if (!matchMedia(LARGE).matches) return
      cancelAnimationFrame(glisse.current)
      glisse.current = 0

      const haut = element.getBoundingClientRect().top + window.scrollY
      const pas = (element.offsetHeight - element.firstElementChild.offsetHeight) / (nombre - 1)
      const cible = index >= nombre ? haut + element.offsetHeight : haut + borner(index, 0, nombre - 1) * pas
      const depart = window.scrollY
      const ecart = cible - depart
      if (estDirect || sansAnimation() || Math.abs(ecart) < 2) {
        window.scrollTo(0, cible)
        return
      }

      const duree = borner(520 + (Math.abs(ecart) / pas) * 260, 700, 2400)
      const debut = performance.now()
      const avancer = (instant) => {
        const x = Math.min(1, (instant - debut) / duree)
        window.scrollTo(0, depart + ecart * (1 - (1 - x) ** 4))
        glisse.current = x < 1 ? requestAnimationFrame(avancer) : 0
      }
      glisse.current = requestAnimationFrame(avancer)
    },
    [nombre],
  )

  useEffect(() => {
    const element = parcours.current
    const large = matchMedia(LARGE)
    let frame = 0
    let repos = 0
    let pieceAuRepos = 0
    let doigtPose = false

    const lire = () => {
      const course = element.offsetHeight - element.firstElementChild.offsetHeight
      if (!large.matches || course <= 0) return null
      const parcouru = -element.getBoundingClientRect().top
      return { p: borner(parcouru / course, 0, 1) * (nombre - 1), surLeFil: parcouru <= course + 1 }
    }

    const mesurer = () => {
      frame = 0
      const etat = lire()
      const p = etat?.p ?? 0
      element.style.setProperty('--p', p.toFixed(4))
      setActif(Math.round(p))
      setEstAuFinal(etat ? !etat.surLeFil : false)
      setEstCouche(etat !== null)
    }

    // Une fois le défilement arrêté, la pièce la plus proche dans le sens du geste vient se poser au centre :
    // un cran de molette suffit à passer à la suivante.
    const poser = () => {
      const etat = lire()
      if (!etat?.surLeFil || doigtPose || glisse.current) return
      const entier = Math.floor(etat.p)
      const reste = etat.p - entier
      if (reste < 0.004 || reste > 0.996) {
        pieceAuRepos = Math.round(etat.p)
        return
      }
      const versLaSuite = etat.p > pieceAuRepos
      pieceAuRepos = versLaSuite ? (reste > 0.12 ? entier + 1 : entier) : reste < 0.88 ? entier : entier + 1
      allerA(pieceAuRepos)
    }

    const planifier = () => {
      frame ||= requestAnimationFrame(mesurer)
      clearTimeout(repos)
      repos = setTimeout(poser, 160)
    }

    const interrompre = () => {
      cancelAnimationFrame(glisse.current)
      glisse.current = 0
    }
    const poserLeDoigt = () => {
      doigtPose = true
      interrompre()
    }
    const leverLeDoigt = () => {
      doigtPose = false
      planifier()
    }

    const clavier = (evenement) => {
      if (evenement.altKey || evenement.ctrlKey || evenement.metaKey) return
      const sens = SUIVANT.includes(evenement.key) ? 1 : PRECEDENT.includes(evenement.key) ? -1 : 0
      const surUnControle = evenement.target instanceof Element && evenement.target.closest('a, button')
      if (!sens || (surUnControle && evenement.key === ' ')) return
      const etat = lire()
      if (!etat) return
      if (etat.surLeFil) {
        evenement.preventDefault()
        allerA(Math.round(etat.p) + sens)
      } else if (sens < 0) {
        evenement.preventDefault()
        allerA(nombre - 1)
      }
    }

    mesurer()
    window.addEventListener('scroll', planifier, { passive: true })
    window.addEventListener('resize', planifier)
    window.addEventListener('wheel', interrompre, { passive: true })
    window.addEventListener('touchstart', poserLeDoigt, { passive: true })
    window.addEventListener('touchend', leverLeDoigt)
    window.addEventListener('touchcancel', leverLeDoigt)
    window.addEventListener('keydown', clavier)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(repos)
      interrompre()
      window.removeEventListener('scroll', planifier)
      window.removeEventListener('resize', planifier)
      window.removeEventListener('wheel', interrompre)
      window.removeEventListener('touchstart', poserLeDoigt)
      window.removeEventListener('touchend', leverLeDoigt)
      window.removeEventListener('touchcancel', leverLeDoigt)
      window.removeEventListener('keydown', clavier)
    }
  }, [nombre, allerA])

  return { parcours, actif, estAuFinal, estCouche, allerA }
}
