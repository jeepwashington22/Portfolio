// Paper plane: a real origami fold of a flat sheet, drawn as a textured/shaded 3D mesh on a 2D canvas.
// Math coordinates: x right, y up, z toward the viewer. The nose points to +x.
// Fold sequence: (1) top + bottom corners fold to the centre line, (2) the new slanted edges fold to the centre
// line, (3) the sheet folds in half (keel), (4) the wings fold out. No dependencies.

const PI = Math.PI
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (f, a, b) => clamp((f - a) / (b - a))
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const lerp = (a, b, t) => a + (b - a) * t

// ---------- vector helpers ----------
function rotAxis(p, a, u, th) {
  const px = p[0] - a[0]
  const py = p[1] - a[1]
  const pz = p[2] - a[2]
  const c = Math.cos(th)
  const s = Math.sin(th)
  const d = u[0] * px + u[1] * py + u[2] * pz
  const cx = u[1] * pz - u[2] * py
  const cy = u[2] * px - u[0] * pz
  const cz = u[0] * py - u[1] * px
  return [
    a[0] + px * c + cx * s + u[0] * d * (1 - c),
    a[1] + py * c + cy * s + u[1] * d * (1 - c),
    a[2] + pz * c + cz * s + u[2] * d * (1 - c),
  ]
}
const rotX = (p, th) => {
  const c = Math.cos(th)
  const s = Math.sin(th)
  return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]
}
const rotZ = (p, th) => {
  const c = Math.cos(th)
  const s = Math.sin(th)
  return [p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2]]
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1
  return [a[0] / l, a[1] / l, a[2] / l]
}
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

// ---------- polygon helpers (2D) ----------
const area2 = (poly) => {
  let s = 0
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i]
    const [x2, y2] = poly[(i + 1) % poly.length]
    s += x1 * y2 - x2 * y1
  }
  return s / 2
}
const ccw = (poly) => (area2(poly) < 0 ? poly.slice().reverse() : poly)
const centroid = (poly) => {
  let x = 0
  let y = 0
  poly.forEach((p) => {
    x += p[0]
    y += p[1]
  })
  return [x / poly.length, y / poly.length]
}
// keep the part of poly where  side * (p[axis] - value) >= 0
function clipHalf(poly, axis, value, side) {
  const out = []
  const inside = (p) => side * (p[axis] - value) >= -1e-9
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]
    const b = poly[(i + 1) % poly.length]
    const ia = inside(a)
    const ib = inside(b)
    if (ia) out.push(a)
    if (ia !== ib) {
      const t = (value - a[axis]) / (b[axis] - a[axis])
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return out
}

// ---------- the model ----------
// c = fuselage height (fraction of the half height), delta = wing dihedral
export function buildPlane(Sw, Sh, opts = {}) {
  const R = Sw / 2
  const a = Sh / 2
  const k = Math.tan(PI / 8) // 22.5 degrees
  const c = a * (opts.keel ?? 0.3)
  const xb = R - a / k // where the 22.5 deg crease meets the top edge
  const thick = opts.thick ?? Math.max(1.4, Sw * 0.0022)

  // upper half (y > 0) geometry, mirrored for the lower half
  const mirror = (p) => [p[0], -p[1]]
  const upper = {
    B3: [[xb, a], [R - a, a], [R, 0]],
    T2a: [[R - a, a], [R - k * a, a], [R, 0]],
    T2b: [[R - k * a, a], [R, a], [R, 0]],
  }
  const M = [[-R, a], [xb, a], [R, 0], [xb, -a], [-R, -a]]

  // hinge builder: axis through A-B, oriented so that a positive angle lifts `moving` toward +z
  const hinge = (A, B, moving) => {
    const aP = [A[0], A[1], 0]
    let u = norm([B[0] - A[0], B[1] - A[1], 0])
    const C = centroid(moving)
    const d = [C[0] - A[0], C[1] - A[1], 0]
    const z = u[0] * d[1] - u[1] * d[0]
    if (z < 0) u = [-u[0], -u[1], 0]
    return { a: aP, u }
  }
  const H = {
    h3u: hinge([xb, a], [R, 0], upper.B3),
    h2u: hinge([R - a, a], [R, 0], [...upper.T2a, ...upper.T2b]),
    h3b: hinge([xb, -a], [R, 0], upper.B3.map(mirror)),
    h2b: hinge([R - a, -a], [R, 0], [...upper.T2a, ...upper.T2b].map(mirror)),
  }

  // fold chains: list of [hingeKey, angleName]
  const bases = [
    { id: 'M', poly: M, chain: [] },
    { id: 'B3u', poly: upper.B3, chain: [['h3u', 'p3']], lay: 'B3' },
    { id: 'T2au', poly: upper.T2a, chain: [['h3u', 'p3'], ['h2u', 'p2']], lay: 'T2a' },
    { id: 'T2bu', poly: upper.T2b, chain: [['h2u', 'p2']], lay: 'T2b' },
    { id: 'B3b', poly: upper.B3.map(mirror), chain: [['h3b', 'p3']], lay: 'B3' },
    { id: 'T2ab', poly: upper.T2a.map(mirror), chain: [['h3b', 'p3'], ['h2b', 'p2']], lay: 'T2a' },
    { id: 'T2bb', poly: upper.T2b.map(mirror), chain: [['h2b', 'p2']], lay: 'T2b' },
  ]

  const applyChain = (P, chain, ang) => {
    let p = [P[0], P[1], 0]
    for (let i = chain.length - 1; i >= 0; i--) {
      const h = H[chain[i][0]]
      p = rotAxis(p, h.a, h.u, ang[chain[i][1]])
    }
    return p
  }
  const invertChain = (P, chain, ang) => {
    let p = [P[0], P[1], 0]
    for (let i = 0; i < chain.length; i++) {
      const h = H[chain[i][0]]
      p = rotAxis(p, h.a, h.u, -ang[chain[i][1]])
    }
    return p
  }

  // cut every fold group by the keel lines (y = -c, 0, c) measured in the fully folded flat state
  const full = { p2: PI, p3: PI }
  const pieces = []
  bases.forEach((b) => {
    const folded = b.poly.map((P) => applyChain(P, b.chain, full)).map((p) => [p[0], p[1]])
    const bands = [
      { zone: 'WT', lo: c, hi: a + 1 },
      { zone: 'FT', lo: 0, hi: c },
      { zone: 'FB', lo: -c, hi: 0 },
      { zone: 'WB', lo: -a - 1, hi: -c },
    ]
    bands.forEach((band) => {
      let poly = clipHalf(folded, 1, band.lo, 1)
      if (poly.length) poly = clipHalf(poly, 1, band.hi, -1)
      if (poly.length < 3 || Math.abs(area2(poly)) < 1e-3) return
      const flat = poly.map((q) => invertChain(q, b.chain, full)).map((p) => [p[0], p[1]])
      pieces.push({ id: `${b.id}:${band.zone}`, base: b, zone: band.zone, flat: ccw(flat) })
    })
  })

  const layerOf = (lay, ang) => {
    const t2 = ang.p2 / PI
    const t3 = ang.p3 / PI
    if (lay === 'B3') return 3 * t3
    if (lay === 'T2a') return t2 + t3
    if (lay === 'T2b') return t2
    return 0
  }

  // step 4 (applied on the folded, flat dart): keel fold, then wings
  const s4 = (P, zone, kappa, omega) => {
    let p = P
    let m = false
    if (zone === 'WB' || zone === 'FB') {
      p = [P[0], -P[1], P[2]]
      m = true
    }
    if (zone === 'FT' || zone === 'FB') p = rotX(p, kappa)
    else p = rotX(rotAxis(p, [0, c, 0], [1, 0, 0], omega), kappa)
    return m ? [p[0], -p[1], p[2]] : p
  }

  // world position of every piece for a given fold state
  const pose = (st) => {
    const ang = { p2: st.p2, p3: st.p3 }
    return pieces.map((pc) => {
      const lay = pc.base.lay ? layerOf(pc.base.lay, ang) : 0
      const verts = pc.flat.map((P) => {
        const p = applyChain(P, pc.base.chain, ang)
        p[2] += lay * thick
        return s4(p, pc.zone, st.kappa, st.omega)
      })
      return { pc, verts }
    })
  }

  return { pieces, pose, R, a, c, thick, Sw, Sh }
}

// ---------- texture of the printed sheet ----------
export function makeTexture(Sw, Sh, dpr, draw) {
  const cv = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(Math.ceil(Sw * dpr), Math.ceil(Sh * dpr)) : document.createElement('canvas')
  cv.width = Math.ceil(Sw * dpr)
  cv.height = Math.ceil(Sh * dpr)
  const g = cv.getContext('2d')
  g.scale(dpr, dpr)
  draw(g, Sw, Sh)
  return cv
}

// ---------- fold timeline: master f (0..1) -> fold angles ----------
export const FOLD_TIMES = {
  p2: [0.06, 0.26],
  p3: [0.28, 0.48],
  kappa: [0.52, 0.68],
  omega: [0.68, 0.84],
  tilt: [0.44, 0.86],
}
export function foldState(f, delta = 0.2) {
  return {
    p2: PI * easeIO(seg(f, ...FOLD_TIMES.p2)),
    p3: PI * easeIO(seg(f, ...FOLD_TIMES.p3)),
    kappa: (PI / 2) * easeIO(seg(f, ...FOLD_TIMES.kappa)),
    omega: -(PI / 2 - delta) * easeIO(seg(f, ...FOLD_TIMES.omega)),
    tilt: easeIO(seg(f, ...FOLD_TIMES.tilt)),
  }
}

// ---------- drawing ----------
const LIGHT = norm([-0.35, 0.55, 0.75])

export function drawPlane(ctx, model, tex, st, cam) {
  const { Sw, Sh } = model
  const posed = model.pose(st)
  const cs = Math.cos(cam.tilt)
  const sn = Math.sin(cam.tilt)

  // model -> camera space
  const toCam = (P) => {
    let p = P
    if (cam.bank) p = rotX(p, cam.bank)
    if (cam.heading) p = rotZ(p, cam.heading)
    if (cam.tilt) p = [p[0], p[1] * cs - p[2] * sn, p[1] * sn + p[2] * cs]
    return p
  }
  const D = cam.dist || 2400
  const scr = (p) => {
    const s = D / (D - p[2])
    return [cam.cx + p[0] * s * cam.scale, cam.cy - p[1] * s * cam.scale]
  }

  const faces = posed.map(({ pc, verts }) => {
    const cv = verts.map(toCam)
    const sp = cv.map(scr)
    // Newell's method: a stable normal even when the first vertices are collinear
    let nx = 0
    let ny = 0
    let nz = 0
    for (let i = 0; i < cv.length; i++) {
      const A = cv[i]
      const B = cv[(i + 1) % cv.length]
      nx += (A[1] - B[1]) * (A[2] + B[2])
      ny += (A[2] - B[2]) * (A[0] + B[0])
      nz += (A[0] - B[0]) * (A[1] + B[1])
    }
    const n = norm([nx, ny, nz])
    const cen = cv.reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]], [0, 0, 0]).map((v) => v / cv.length)
    return { pc, cv, sp, n, depth: cen[2], front: n[2] > 0 }
  })
  faces.sort((A, B) => A.depth - B.depth)

  const ground = cam.shadow
  if (ground && ground.alpha > 0.005) {
    ctx.save()
    ctx.translate(ground.x, ground.y)
    ctx.scale(1, ground.squash ?? 0.32)
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, ground.r)
    g.addColorStop(0, `rgba(60,38,0,${ground.alpha})`)
    g.addColorStop(1, 'rgba(60,38,0,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, ground.r, 0, PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // soft contact shadow of the sheet itself (strongest while it lies flat)
  if (cam.sheetShadow > 0.02) {
    ctx.save()
    ctx.shadowColor = `rgba(70,45,0,${0.32 * cam.sheetShadow})`
    ctx.shadowBlur = 34 * cam.scale
    ctx.shadowOffsetX = 10000
    ctx.shadowOffsetY = 18 * cam.scale
    ctx.translate(-10000, 0)
    ctx.fillStyle = '#000'
    faces.forEach((f) => {
      if (f.pc.base.id !== 'M') return
      ctx.beginPath()
      ctx.moveTo(f.sp[0][0], f.sp[0][1])
      for (let i = 1; i < f.sp.length; i++) ctx.lineTo(f.sp[i][0], f.sp[i][1])
      ctx.closePath()
      ctx.fill()
    })
    ctx.restore()
  }

  // crease lines only appear once the paper starts to fold
  const creaseAlpha = 0.3 * clamp((st.p2 + st.kappa) / 0.35)

  faces.forEach((f) => {
    const { sp, n, pc } = f
    const lit = clamp(dot(n, LIGHT) * (f.front ? 1 : -1), 0, 1)
    ctx.beginPath()
    ctx.moveTo(sp[0][0], sp[0][1])
    for (let i = 1; i < sp.length; i++) ctx.lineTo(sp[i][0], sp[i][1])
    ctx.closePath()

    if (f.front && tex) {
      // affine texture mapping, one triangle at a time (fan)
      for (let i = 1; i < pc.flat.length - 1; i++) {
        const s0 = pc.flat[0]
        const s1 = pc.flat[i]
        const s2 = pc.flat[i + 1]
        const d0 = sp[0]
        const d1 = sp[i]
        const d2 = sp[i + 1]
        const ux0 = s0[0] + Sw / 2
        const uy0 = Sh / 2 - s0[1]
        const ux1 = s1[0] + Sw / 2 - ux0
        const uy1 = Sh / 2 - s1[1] - uy0
        const ux2 = s2[0] + Sw / 2 - ux0
        const uy2 = Sh / 2 - s2[1] - uy0
        const det = ux1 * uy2 - ux2 * uy1
        if (Math.abs(det) < 1e-6) continue
        const dx1 = d1[0] - d0[0]
        const dy1 = d1[1] - d0[1]
        const dx2 = d2[0] - d0[0]
        const dy2 = d2[1] - d0[1]
        const A = (dx1 * uy2 - dx2 * uy1) / det
        const C = (dx2 * ux1 - dx1 * ux2) / det
        const B = (dy1 * uy2 - dy2 * uy1) / det
        const Dd = (dy2 * ux1 - dy1 * ux2) / det
        const E = d0[0] - A * ux0 - C * uy0
        const F = d0[1] - B * ux0 - Dd * uy0
        ctx.save()
        // slightly grown clip hides hairline seams between triangles
        ctx.beginPath()
        const gx = (d0[0] + d1[0] + d2[0]) / 3
        const gy = (d0[1] + d1[1] + d2[1]) / 3
        ;[d0, d1, d2].forEach((q, j) => {
          const vx = q[0] - gx
          const vy = q[1] - gy
          const l = Math.hypot(vx, vy) || 1
          const px = q[0] + (vx / l) * 0.6
          const py = q[1] + (vy / l) * 0.6
          if (j === 0) ctx.moveTo(px, py)
          else ctx.lineTo(px, py)
        })
        ctx.closePath()
        ctx.clip()
        ctx.transform(A, B, C, Dd, E, F)
        ctx.drawImage(tex, 0, 0, tex.width, tex.height, 0, 0, Sw, Sh)
        ctx.restore()
      }
      // (the canvas path is not part of save/restore, so rebuild the face outline before shading it)
      ctx.beginPath()
      ctx.moveTo(sp[0][0], sp[0][1])
      for (let i = 1; i < sp.length; i++) ctx.lineTo(sp[i][0], sp[i][1])
      ctx.closePath()
      ctx.fillStyle = `rgba(40,26,0,${(1 - lit) * 0.2})`
      ctx.fill()
    } else {
      // back of the paper: plain, slightly warmer/darker
      const base = f.front ? [252, 250, 244] : [246, 242, 230]
      const sh = 0.84 + 0.16 * lit
      ctx.fillStyle = `rgb(${(base[0] * sh) | 0},${(base[1] * sh) | 0},${(base[2] * sh) | 0})`
      ctx.fill()
    }
    if (creaseAlpha > 0.004) {
      ctx.lineWidth = 0.8
      ctx.strokeStyle = `rgba(80,55,10,${creaseAlpha})`
      ctx.lineJoin = 'round'
      ctx.stroke()
    }
  })
}