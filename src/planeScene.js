// Scene controller for the Tech Stack -> paper plane -> Project Showcase transition.
// Framework-agnostic: the React app (and the test page) just call scene.render(state) and cardPose().
import { buildPlane, makeTexture, foldState, drawPlane } from './paperPlane.js'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (f, a, b) => clamp((f - a) / (b - a))
const lerp = (a, b, t) => a + (b - a) * t
const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeInOutSine = (t) => -(Math.cos(Math.PI * t) - 1) / 2
const easeOut = (t) => 1 - Math.pow(1 - t, 3)
const PI_ = Math.PI

export const SHEET_SCALE = 0.62 // the sheet shrinks to this fraction of the screen before it folds
export const SHEET_CY = 0.36 // and sits at this height (fraction of the screen)

export const CARDS_PER_PAGE = 3
const SLOT_Y = [0.2, 0.5, 0.8] // vertical slot of the 1st/2nd/3rd card on a page (fraction of the screen)

// World layout: every page is one screen tall. Cards zigzag left/right/left..., the plane weaves on the opposite side.
export function buildLayout(n, W, H) {
  const pages = Math.max(1, Math.ceil(n / CARDS_PER_PAGE))
  const cards = Array.from({ length: n }, (_, i) => {
    const page = Math.floor(i / CARDS_PER_PAGE)
    const slot = i % CARDS_PER_PAGE
    const left = i % 2 === 0
    return { x: (left ? 0.27 : 0.73) * W, y: (page + SLOT_Y[slot]) * H, px: (left ? 0.73 : 0.27) * W }
  })
  return { pages, worldH: pages * H, cards }
}

// ---------- path (Catmull-Rom, resampled by arc length, extended past both ends) ----------
export function buildPath(pts) {
  const P = [pts[0], ...pts, pts[pts.length - 1]]
  const dense = []
  for (let i = 1; i < P.length - 2; i++) {
    const p0 = P[i - 1]
    const p1 = P[i]
    const p2 = P[i + 1]
    const p3 = P[i + 2]
    for (let j = 0; j < 48; j++) {
      const t = j / 48
      const t2 = t * t
      const t3 = t2 * t
      dense.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ])
    }
  }
  dense.push(pts[pts.length - 1])
  const len = [0]
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]))
  const L = len[len.length - 1]

  // position + tangent at arc length s (any s: extended linearly beyond the ends)
  const at = (s) => {
    let a
    let b
    let t
    if (s <= 0) {
      a = dense[0]
      b = dense[1]
      const l = len[1]
      const tx = (b[0] - a[0]) / l
      const ty = (b[1] - a[1]) / l
      return { x: a[0] + tx * s, y: a[1] + ty * s, tx, ty }
    }
    if (s >= L) {
      a = dense[dense.length - 2]
      b = dense[dense.length - 1]
      const l = len[len.length - 1] - len[len.length - 2]
      const tx = (b[0] - a[0]) / l
      const ty = (b[1] - a[1]) / l
      return { x: b[0] + tx * (s - L), y: b[1] + ty * (s - L), tx, ty }
    }
    let lo = 0
    let hi = len.length - 1
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1
      if (len[m] <= s) lo = m
      else hi = m
    }
    a = dense[lo]
    b = dense[hi]
    t = (s - len[lo]) / (len[hi] - len[lo] || 1)
    const l = len[hi] - len[lo] || 1
    return { x: lerp(a[0], b[0], t), y: lerp(a[1], b[1], t), tx: (b[0] - a[0]) / l, ty: (b[1] - a[1]) / l }
  }
  const keyLen = (k) => len[Math.min(k * 48, len.length - 1)] // arc length at control point k
  return { dense, len, L, at, keyLen }
}

// ---------- project cards: fixed in the world, the camera scrolls down over them ----------
export function cardPose(i, layout, walk, W, H) {
  const c = layout.cards[i]
  const camY = walk * (layout.pages - 1) * H
  const y = c.y - camY
  const intro = easeOut(clamp(walk / 0.06)) // cards pop in as the plane lands
  const enter = easeOut(clamp((H * 1.05 - y) / (H * 0.2))) // and grow in from the bottom edge
  const scale = (0.9 + 0.2 * clamp(y / H)) * intro * enter
  const rot = (i % 2 === 0 ? -1 : 1) * 0.05
  return { x: c.x, y, scale, rot, z: Math.round(y), visible: scale > 0.01 && y > -H * 0.3 && y < H * 1.2 }
}

// ---------- texture printed on the sheet (matches the Tech Stack page once its icons are gone) ----------
function drawSheet(g, w, h, stageW, k) {
  g.fillStyle = '#F4F6F8'
  g.fillRect(0, 0, w, h)
  const glow = g.createRadialGradient(w * 0.1, h * 0.9, 0, w * 0.1, h * 0.9, Math.max(w, h) * 0.65)
  glow.addColorStop(0, 'rgba(247,181,0,0.14)')
  glow.addColorStop(1, 'rgba(247,181,0,0)')
  g.fillStyle = glow
  g.fillRect(0, 0, w, h)
  const fs = Math.min(stageW * 0.125, 208) * k
  g.font = `900 ${fs}px Anton, "Bebas Neue", Impact, "Arial Narrow Bold", "Arial Narrow", sans-serif`
  g.textBaseline = 'middle'
  g.textAlign = 'left'
  const a = 'TECH'
  const b = 'STACK'
  const gap = fs * 0.28
  const wa = g.measureText(a).width
  const wb = g.measureText(b).width
  const x0 = (w - (wa + gap + wb)) / 2
  const y = h / 2 + fs * 0.04
  ;[
    ['rgba(146,90,0,0.18)', 0, fs * 0.05],
    ['#f2b200', 0, 0],
  ].forEach(([col, dx, dy]) => {
    g.fillStyle = col
    g.fillText(a, x0 + dx, y + dy)
    g.fillText(b, x0 + wa + gap + dx, y + dy)
  })
}

// ---------- the scene ----------
export function createPlaneScene(canvas, count = 6) {
  const ctx = canvas.getContext('2d')
  let W = 0
  let H = 0
  let dpr = 1
  let model = null
  let tex = null
  let path = null
  let layout = null
  let L0 = 0
  let Lend = 0

  const build = () => {
    model = buildPlane(W * SHEET_SCALE, H * SHEET_SCALE)
    tex = makeTexture(W * SHEET_SCALE, H * SHEET_SCALE, dpr, (g, w, h) => drawSheet(g, w, h, W, SHEET_SCALE))
    layout = buildLayout(count, W, H)
    const pts = [[0.5 * W, SHEET_CY * H], ...layout.cards.map((c) => [c.px, c.y]), [0.5 * W, layout.worldH + 0.12 * H]]
    path = buildPath(pts)
    L0 = path.keyLen(1) // plane lands beside the first card at the end of the flight
    Lend = path.keyLen(count) // ...and ends beside the last card
  }

  const resize = () => {
    W = canvas.clientWidth
    H = canvas.clientHeight
    if (!W || !H) return false
    dpr = Math.min(1.5, window.devicePixelRatio || 1)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    build()
    return true
  }

  // state: { fold: 0..1, flight: 0..1, walk: 0..1 }
  // returns the x (px) up to which the Contact page is wiped in behind the plane (0 = not yet)
  const render = ({ fold = 0, flight = 0, walk = 0, exit = 0, turn = 0 }) => {
    if (!W && !resize()) return 0
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)

    const camY = walk * (layout.pages - 1) * H
    const flown = walk > 0 ? L0 + walk * (Lend - L0) : flight <= 0 ? 0 : easeInOutSine(flight) * L0

    const st = foldState(fold)
    const headIn = easeIO(seg(fold, 0.7, 0.94))
    const cam = {
      cx: W / 2,
      cy: H * SHEET_CY,
      scale: 1,
      tilt: -st.tilt * 0.92, // negative: the camera looks down on the plane from above, so it stays right side up
      heading: -0.5 * headIn,
      bank: 0.08 * headIn,
      dist: Math.max(W, H) * 1.6,
    }
    let lift = 0
    if (flight > 0) {
      const p = path.at(flown)
      const pb = path.at(Math.max(0, flown - 60))
      const pa = path.at(flown + 60)
      const ang = Math.atan2(p.ty, p.tx)
      const curve = Math.atan2(pa.ty, pa.tx) - Math.atan2(pb.ty, pb.tx)
      const wrap = Math.atan2(Math.sin(curve), Math.cos(curve))
      const settle = easeOut(seg(flight, 0, 0.12))
      cam.cx = p.x
      cam.cy = p.y - camY
      cam.heading = lerp(-0.5, -ang, settle)
      cam.bank = lerp(0.08, clamp(-wrap * 1.6, -0.5, 0.5), settle)
      cam.scale = lerp(1, 0.4, easeOut(seg(flight, 0, 0.5)))
      lift = Math.sin(Math.PI * clamp(flight * 3)) * 10
      cam.cy -= lift * 0.3
    }
    // exit: after the last project the plane levels out and flies horizontally across the screen (left -> right)
    let wipe = 0
    if (exit > 0 && flight > 0) {
      const x0 = cam.cx
      const e = easeInOutSine(exit)
      const lvl = easeOut(seg(exit, 0, 0.35))
      cam.cx = lerp(x0, W * 1.2, e)
      cam.cy = lerp(cam.cy, H * 0.5, lvl)
      cam.heading = lerp(cam.heading, 0, lvl)
      cam.bank = lerp(cam.bank, 0.12 * Math.sin(Math.PI * exit), lvl)
      cam.scale = lerp(0.4, 0.55, lvl)
      wipe = clamp((cam.cx - x0) / (W * 1.2 - x0)) * W * 1.04
    }
    // scrolling back: the plane turns around (in the plane of flight, still right side up) and flies back the way it came
    if (turn > 0 && flight > 0) {
      const t = easeInOutSine(turn) * clamp(flight * 8) // fades out as it settles back onto the sheet
      cam.heading += PI_ * t
      cam.bank = lerp(cam.bank, -cam.bank, t)
    }
    const sheetFlat = 1 - easeIO(seg(fold, 0.5, 0.9))
    cam.shadow = {
      x: cam.cx - 14 * cam.scale,
      y: cam.cy + (90 + lift) * cam.scale,
      r: 250 * cam.scale,
      alpha: 0.08 + 0.16 * (1 - sheetFlat),
      squash: 0.22,
    }
    cam.sheetShadow = sheetFlat
    drawPlane(ctx, model, tex, st, cam)
    return wipe
  }

  return { render, resize, get path() { return path },
    get layout() { return layout }, get size() { return [W, H] } }
}