// Convertit images/<id>.(png|jpg|jpeg|webp) en WebP carrés légers dans src/plats/,
// recadrés pour que chaque assiette soit centrée et occupe la même place.
import { mkdir, readdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'
import { trouverAssiette } from './assiette.mjs'

const SOURCE = 'images'
const CIBLE = 'src/plats'
const TAILLE = 800
// Part du côté de l'image qu'occupe le diamètre de l'assiette. À 1, l'assiette touche les bords :
// le cadre rond de la page coupe alors au ras de l'assiette et la nappe disparaît.
const PART = Number(process.env.PART_ASSIETTE ?? 1)
// En dessous de cette part du bord retrouvée, la détection n'est pas fiable.
const TOUR_MIN = 0.5

async function lireCarre(fichier) {
  const origine = sharp(path.join(SOURCE, fichier))
  const { width, height } = await origine.metadata()
  const cote = Math.min(width, height)
  const { data, info } = await origine
    .extract({ left: Math.floor((width - cote) / 2), top: Math.floor((height - cote) / 2), width: cote, height: cote })
    .raw()
    .toBuffer({ resolveWithObject: true })
  return { data, info, cote }
}

async function cadrer({ data, info, cote }, assiette) {
  const taille = Math.round((2 * assiette.rayon * cote) / PART)
  const gauche = Math.round(assiette.x * cote - taille / 2)
  const haut = Math.round(assiette.y * cote - taille / 2)
  const marge = Math.max(0, -gauche, -haut, gauche + taille - cote, haut + taille - cote)
  const cadre = { left: gauche + marge, top: haut + marge, width: taille, height: taille }
  if (marge === 0) return sharp(data, { raw: info }).extract(cadre)
  // Le cadre dépasse de la photo : on la prolonge en miroir, la nappe continue.
  const prolongee = await sharp(data, { raw: info })
    .extend({ top: marge, bottom: marge, left: marge, right: marge, extendWith: 'mirror' })
    .raw()
    .toBuffer({ resolveWithObject: true })
  return sharp(prolongee.data, { raw: prolongee.info }).extract(cadre)
}

async function preparer(fichier) {
  const carre = await lireCarre(fichier)
  const assiette = await trouverAssiette(sharp(carre.data, { raw: carre.info }))
  const estRecadree = assiette !== null && assiette.tour >= TOUR_MIN
  if (!estRecadree) console.warn(`${fichier} : assiette introuvable, image gardée telle quelle`)
  const image = estRecadree ? await cadrer(carre, assiette) : sharp(carre.data, { raw: carre.info })
  await image
    .resize(TAILLE, TAILLE, { fit: 'cover' })
    .webp({ quality: 80 })
    .toFile(path.join(CIBLE, `${path.parse(fichier).name}.webp`))
}

await rm(CIBLE, { recursive: true, force: true })
await mkdir(CIBLE, { recursive: true })
const fichiers = (await readdir(SOURCE)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
await Promise.all(fichiers.map(preparer))
console.log(`${fichiers.length} image(s) préparée(s)`)
