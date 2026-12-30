// Convertit images/<id>.(png|jpg|jpeg|webp) en WebP carrés légers dans src/plats/
import { mkdir, readdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'images'
const CIBLE = 'src/plats'

await rm(CIBLE, { recursive: true, force: true })
await mkdir(CIBLE, { recursive: true })
const fichiers = (await readdir(SOURCE)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f))
for (const f of fichiers) {
  await sharp(path.join(SOURCE, f))
    .resize(800, 800, { fit: 'cover' })
    .webp({ quality: 80 })
    .toFile(path.join(CIBLE, `${path.parse(f).name}.webp`))
}
console.log(`${fichiers.length} image(s) préparée(s)`)
