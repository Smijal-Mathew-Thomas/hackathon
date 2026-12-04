// Tiny, framework-agnostic animation helpers for canvas cards.
// Times are in milliseconds. No dependencies.

export const ease = {
  linear: (t) => t,
  in: (t) => t * t * t, // ease-in (cubic)
  out: (t) => 1 - (1 - t) ** 3, // ease-out (cubic)
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  // pop: 0 -> 1.2 -> 1 (overshoot)
  pop: (t) => (t < 0.6 ? (t / 0.6) * 1.2 : 1.2 - ((t - 0.6) / 0.4) * 0.2),
}

const clamp01 = (t) => Math.max(0, Math.min(1, t))
export const lerp = (a, b, t) => a + (b - a) * t

// Progress 0..1 of a tween that started at `start` and lasts `duration` ms.
export function progress(now, start, duration, easing = ease.linear) {
  if (duration <= 0) return easing(now >= start ? 1 : 0)
  return easing(clamp01((now - start) / duration))
}

// Tween one number: tween(now, start, 300, 0, 100, ease.out)
export function tween(now, start, duration, from, to, easing = ease.linear) {
  return lerp(from, to, progress(now, start, duration, easing))
}

// Card motion spec (ms) - single source of truth for durations.
export const MOTION = {
  slide: 300, // inventory -> fusion slot, ease-out
  merge: 400, // both slots -> centre, ease-in, scale 1.1
  shake: 150, // screen shake during merge
  flash: 120, // white fade
  reveal: 500, // card flip scaleX 1 -> 0 -> 1
  banner: 900, // keep the discovery banner visible before the quiz
  noReaction: 250, // horizontal shake, then return
  dexPop: 350, // scale 0 -> 1.2 -> 1
  holo: 2000, // rare-card shine loop
}

// Horizontal shake offset in px (decays to 0 over `duration`).
export function shakeX(now, start, duration, amplitude = 10) {
  const t = progress(now, start, duration)
  if (t >= 1) return 0
  return Math.sin(t * Math.PI * 8) * amplitude * (1 - t)
}

// Flip: scaleX goes 1 -> 0 (first half, show back) -> 1 (second half, show front).
export function flip(now, start, duration = MOTION.reveal) {
  const t = progress(now, start, duration)
  return { scaleX: Math.abs(Math.cos(t * Math.PI)), showFront: t >= 0.5 }
}

// Draw something with a transform around its centre (cx, cy).
// opts: { scale, scaleX, scaleY, rotate (radians), alpha, glow (colour), glowSize }
export function withTransform(ctx, cx, cy, opts, draw) {
  const { scale = 1, scaleX = 1, scaleY = 1, rotate = 0, alpha = 1 } = opts
  ctx.save()
  ctx.translate(cx, cy)
  if (rotate) ctx.rotate(rotate)
  ctx.scale(scale * scaleX, scale * scaleY)
  ctx.globalAlpha *= alpha
  if (opts.glow) {
    ctx.shadowColor = opts.glow
    ctx.shadowBlur = opts.glowSize ?? 25
  }
  try {
    draw(ctx) // draw centred on (0, 0)
  } finally {
    ctx.restore()
  }
}

// Hover: lift 8px and tilt up to ~6 degrees toward the mouse.
export function hoverPose(mouseX, mouseY, cx, cy, w, h) {
  const over = Math.abs(mouseX - cx) < w / 2 && Math.abs(mouseY - cy) < h / 2
  if (!over) return { lift: 0, rotate: 0, over }
  const dx = (mouseX - cx) / (w / 2) // -1..1
  return { lift: -8, rotate: dx * 0.1, over }
}

// Full-screen white flash; alpha fades 1 -> 0 over MOTION.flash.
export function drawFlash(ctx, now, start, width, height, opts = {}) {
  if (opts.reducedMotion) return
  const a = 1 - progress(now, start, MOTION.flash)
  if (a <= 0) return
  ctx.save()
  ctx.fillStyle = `rgba(255,255,255,${a})`
  ctx.fillRect(0, 0, width, height)
  ctx.restore()
}

// Rare cards: a diagonal shiny band that sweeps across the card every 2 s.
// Call inside a transform centred on the card.
export function drawHoloSweep(ctx, now, w, h) {
  const t = (now % MOTION.holo) / MOTION.holo
  const x = lerp(-w, w, t)
  ctx.save()
  ctx.beginPath()
  if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, w * 0.06)
  else ctx.rect(-w / 2, -h / 2, w, h)
  ctx.clip()
  const g = ctx.createLinearGradient(x - w / 6, -h / 2, x + w / 6, h / 2)
  g.addColorStop(0, "rgba(255,255,255,0)")
  g.addColorStop(0.5, "rgba(255,255,255,0.45)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(-w / 2, -h / 2, w, h)
  ctx.restore()
}
