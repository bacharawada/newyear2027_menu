// Repère l'assiette ronde d'une photo carrée prise du dessus.
// Le fond (nappe, bougies, plis) et le contenu de l'assiette varient trop pour un seuil de couleur :
// on cherche le cercle que dessinent les contours, par leur direction (transformée de Hough).

const COTE = 320
const RAYON_MIN = 0.28
const RAYON_MAX = 0.53
const SECTEURS = 120
// Un point n'appartient au bord de l'assiette que si son contour est perpendiculaire au rayon.
const ALIGNEMENT = 0.9

function contours(pixels) {
  const gx = new Float32Array(COTE * COTE)
  const gy = new Float32Array(COTE * COTE)
  const force = new Float32Array(COTE * COTE)
  for (let y = 1; y < COTE - 1; y++) {
    for (let x = 1; x < COTE - 1; x++) {
      let fx = 0
      let fy = 0
      let max = 0
      for (let canal = 0; canal < 3; canal++) {
        const p = (i, j) => pixels[((y + j) * COTE + x + i) * 3 + canal]
        const dx = p(1, -1) + 2 * p(1, 0) + p(1, 1) - p(-1, -1) - 2 * p(-1, 0) - p(-1, 1)
        const dy = p(-1, 1) + 2 * p(0, 1) + p(1, 1) - p(-1, -1) - 2 * p(0, -1) - p(1, -1)
        const norme = Math.hypot(dx, dy)
        if (norme > max) {
          max = norme
          fx = dx
          fy = dy
        }
      }
      const i = y * COTE + x
      force[i] = max
      gx[i] = max ? fx / max : 0
      gy[i] = max ? fy / max : 0
    }
  }
  const seuil = Float32Array.from(force).sort()[Math.floor(COTE * COTE * 0.86)]
  const points = []
  for (let i = 0; i < COTE * COTE; i++) if (force[i] > seuil) points.push(i)
  return { points, gx, gy }
}

// Chaque point de contour vote pour les centres possibles, de part et d'autre, le long de son gradient.
function centreProbable({ points, gx, gy }) {
  const votes = new Float32Array(COTE * COTE)
  for (const i of points) {
    const x = i % COTE
    const y = Math.floor(i / COTE)
    for (let r = RAYON_MIN * COTE; r <= RAYON_MAX * COTE; r++) {
      for (const sens of [-1, 1]) {
        const cx = Math.round(x + sens * r * gx[i])
        const cy = Math.round(y + sens * r * gy[i])
        if (cx >= 0 && cx < COTE && cy >= 0 && cy < COTE) votes[cy * COTE + cx]++
      }
    }
  }
  let centre = [COTE / 2, COTE / 2]
  let max = -1
  for (let y = Math.floor(0.3 * COTE); y < 0.7 * COTE; y++) {
    for (let x = Math.floor(0.3 * COTE); x < 0.7 * COTE; x++) {
      let somme = 0
      for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) somme += votes[(y + j) * COTE + x + i]
      if (somme > max) {
        max = somme
        centre = [x, y]
      }
    }
  }
  return centre
}

function surLeBord(i, cx, cy, { gx, gy }) {
  const dx = (i % COTE) - cx
  const dy = Math.floor(i / COTE) - cy
  const distance = Math.hypot(dx, dy)
  return { dx, dy, distance, estAligne: Math.abs((dx * gx[i] + dy * gy[i]) / distance) >= ALIGNEMENT }
}

// Part du tour (0 à 1) couverte par des contours, pour chaque rayon autour du centre.
function tourParRayon([cx, cy], bords) {
  const anneaux = Array.from({ length: Math.ceil(RAYON_MAX * COTE) + 3 }, () => new Uint8Array(SECTEURS))
  for (const i of bords.points) {
    const { dx, dy, distance, estAligne } = surLeBord(i, cx, cy, bords)
    if (distance < RAYON_MIN * COTE || distance > RAYON_MAX * COTE || !estAligne) continue
    const secteur = Math.floor(((Math.atan2(dy, dx) + Math.PI) / (2 * Math.PI)) * SECTEURS) % SECTEURS
    anneaux[Math.round(distance)][secteur] = 1
  }
  return anneaux.map((anneau, r) => {
    let couverts = 0
    for (let s = 0; s < SECTEURS; s++) if (anneau[s] || anneaux[r - 1]?.[s] || anneaux[r + 1]?.[s]) couverts++
    return couverts / SECTEURS
  })
}

// Cercle des moindres carrés passant par les points de contour proches du cercle estimé.
function ajuster(cercle, bords) {
  let sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0, sxz = 0, syz = 0, sz = 0, n = 0
  for (const i of bords.points) {
    const { distance, estAligne } = surLeBord(i, cercle.x, cercle.y, bords)
    if (Math.abs(distance - cercle.rayon) > 2 || !estAligne) continue
    const x = i % COTE
    const y = Math.floor(i / COTE)
    const z = x * x + y * y
    sx += x; sy += y; sxx += x * x; syy += y * y; sxy += x * y; sxz += x * z; syz += y * z; sz += z; n++
  }
  if (n < 12) return cercle
  // x² + y² = a·x + b·y + c, résolu par élimination de Gauss.
  const m = [[sxx, sxy, sx, sxz], [sxy, syy, sy, syz], [sx, sy, n, sz]]
  for (let i = 0; i < 3; i++) {
    let pivot = i
    for (let k = i + 1; k < 3; k++) if (Math.abs(m[k][i]) > Math.abs(m[pivot][i])) pivot = k
    ;[m[i], m[pivot]] = [m[pivot], m[i]]
    if (Math.abs(m[i][i]) < 1e-9) return cercle
    for (let k = i + 1; k < 3; k++) {
      const facteur = m[k][i] / m[i][i]
      for (let j = i; j < 4; j++) m[k][j] -= facteur * m[i][j]
    }
  }
  const sol = [0, 0, 0]
  for (let i = 2; i >= 0; i--) {
    let valeur = m[i][3]
    for (let j = i + 1; j < 3; j++) valeur -= m[i][j] * sol[j]
    sol[i] = valeur / m[i][i]
  }
  const x = sol[0] / 2
  const y = sol[1] / 2
  return { x, y, rayon: Math.sqrt(sol[2] + x * x + y * y) }
}

// `image` : instance sharp d'une image carrée.
// Rend le centre et le rayon de l'assiette en fractions du côté, et `tour`, la part du bord retrouvée (0 à 1).
export async function trouverAssiette(image) {
  const pixels = await image.clone().resize(COTE, COTE, { fit: 'fill' }).removeAlpha().blur(1).raw().toBuffer()
  const bords = contours(pixels)
  const centre = centreProbable(bords)
  const tours = tourParRayon(centre, bords)
  // Le liseré, le marli et l'ombre dessinent plusieurs cercles : le bord de l'assiette est le plus grand.
  const plancher = Math.max(0.4, Math.max(...tours) * 0.7)
  let rayon = tours.length - 1
  while (rayon > 0 && tours[rayon] < plancher) rayon--
  if (rayon === 0) return null
  let cercle = { x: centre[0], y: centre[1], rayon }
  for (let passe = 0; passe < 4; passe++) cercle = ajuster(cercle, bords)
  return { x: cercle.x / COTE, y: cercle.y / COTE, rayon: cercle.rayon / COTE, tour: tours[rayon] }
}
