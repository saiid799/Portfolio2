// Tiny synthesized UI sounds (Web Audio, no files). Quiet, short, and only after a user gesture.
let ctx: AudioContext | null = null

export const soundOn = () => {
  try {
    return localStorage.getItem('snd') === '1'
  } catch {
    return false
  }
}
export const setSoundOn = (on: boolean) => {
  try {
    localStorage.setItem('snd', on ? '1' : '0')
  } catch {}
  if (on) startAmbience()
  else stopAmbience()
}

/*
 * The site's soundscape: a quiet night around a cut crystal. Deliberately not music: no notes, melody
 * or rhythm, only filtered noise (low air, a thin glassy hiss) and, now and then, the faint click of a facet.
 */
let bed: { out: GainNode; nodes: AudioScheduledSourceNode[]; timer: number } | null = null
let noise: AudioBuffer | null = null

function noiseBuffer(c: AudioContext) {
  if (noise) return noise
  noise = c.createBuffer(1, c.sampleRate * 6, c.sampleRate)
  const d = noise.getChannelData(0)
  let last = 0
  for (let i = 0; i < d.length; i++) {
    // part "brown" (depth), part white (air)
    const white = Math.random() * 2 - 1
    last = (last + 0.02 * white) / 1.02
    d[i] = last * 3 + white * 0.08
  }
  return noise
}

/** One layer: looping noise through a filter that slowly drifts. */
function layer(c: AudioContext, out: GainNode, type: BiquadFilterType, freq: number, level: number, drift: number, rate: number) {
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c)
  src.loop = true
  const filter = c.createBiquadFilter()
  filter.type = type
  filter.frequency.value = freq
  filter.Q.value = 0.5
  const gain = c.createGain()
  gain.gain.value = level
  const lfo = c.createOscillator()
  const depth = c.createGain()
  lfo.frequency.value = rate
  depth.gain.value = drift
  lfo.connect(depth).connect(filter.frequency)
  src.connect(filter).connect(gain).connect(out)
  src.start(0, Math.random() * 5)
  lfo.start()
  return [src, lfo]
}

/** One short, unpitched click of filtered noise: stone or glass touched lightly. */
function tick(c: AudioContext, freq: number, level: number, len: number, delay = 0, pan = 0) {
  const t = c.currentTime + delay
  const src = c.createBufferSource()
  src.buffer = noiseBuffer(c)
  const filter = c.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.value = freq
  filter.Q.value = 1.1
  const gain = c.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(level, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
  const side = c.createStereoPanner()
  side.pan.value = pan
  src.connect(filter).connect(gain).connect(side).connect(c.destination)
  src.start(t, Math.random() * 5)
  src.stop(t + len + 0.02)
}

/** A passing rush of air: used when travelling between sections and through the portal. */
export function whoosh(strength = 0.25, seconds = 1.1) {
  if (!soundOn() || !ctx || ctx.state !== 'running') return
  const t = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer(ctx)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.9
  filter.frequency.setValueAtTime(220, t)
  filter.frequency.exponentialRampToValueAtTime(1500, t + seconds * 0.6)
  filter.frequency.exponentialRampToValueAtTime(260, t + seconds)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(strength * 0.22, t + seconds * 0.5)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  const pan = ctx.createStereoPanner()
  pan.pan.setValueAtTime(-0.5, t)
  pan.pan.linearRampToValueAtTime(0.5, t + seconds)
  src.connect(filter).connect(gain).connect(pan).connect(ctx.destination)
  src.start(t, Math.random() * 4)
  src.stop(t + seconds)
}

/** Browsers only allow audio after a tap or key press, so call this from one. */
export function startAmbience() {
  if (!soundOn()) return
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    if (bed) return
    const out = ctx.createGain()
    out.gain.setValueAtTime(0.0001, ctx.currentTime)
    out.gain.exponentialRampToValueAtTime(0.032, ctx.currentTime + 4)
    out.connect(ctx.destination)
    const nodes = [
      ...layer(ctx, out, 'lowpass', 130, 0.8, 40, 0.04), // night depth
      ...layer(ctx, out, 'bandpass', 520, 0.16, 200, 0.06), // slow air
      ...layer(ctx, out, 'highpass', 6500, 0.025, 1200, 0.025), // glassy hiss
    ]
    const timer = window.setInterval(() => {
      if (document.hidden || !ctx || ctx.state !== 'running' || Math.random() > 0.4) return
      // a facet catching the light: two or three tiny clicks drifting to one side
      const pan = Math.random() * 1.2 - 0.6
      for (let i = 0; i < 2 + Math.round(Math.random()); i++) tick(ctx, 5200 + Math.random() * 3000, 0.012, 0.05, i * (0.07 + Math.random() * 0.08), pan)
    }, 7000)
    bed = { out, nodes, timer }
  } catch {}
}

export function stopAmbience() {
  if (!bed || !ctx) return
  const { out, nodes, timer } = bed
  bed = null
  clearInterval(timer)
  out.gain.cancelScheduledValues(ctx.currentTime)
  out.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.12)
  for (const n of nodes) n.stop(ctx.currentTime + 0.6)
}

/** silence in background tabs */
export function pauseAudio(hidden: boolean) {
  if (ctx) void (hidden ? ctx.suspend() : ctx.resume())
}

const sounds = {
  // unpitched clicks: [centre of the noise band, start (s), length (s), level]
  hover: [[5200, 0, 0.025, 0.012]],
  tap: [[2400, 0, 0.045, 0.05]],
  open: [[1500, 0, 0.07, 0.045], [4200, 0.05, 0.06, 0.03]],
  right: [[3600, 0, 0.05, 0.05], [6000, 0.08, 0.09, 0.035]],
  wrong: [[420, 0, 0.14, 0.09]],
}

export function play(name: keyof typeof sounds) {
  if (!soundOn()) return
  try {
    // brushing over something must not be what creates the audio context
    if (name === 'hover' && ctx?.state !== 'running') return
    ctx ??= new AudioContext()
    void ctx.resume()
    for (const [freq, at, len, level] of sounds[name]) tick(ctx, freq, level, len, at)
  } catch {}
}

/** A small burst of dots at a point. Like the hero planet, it stays on under reduced motion: it is tiny and brief. */
export function spark(x: number, y: number, count = 6, reach = 26) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('span')
    dot.setAttribute('aria-hidden', 'true')
    dot.className = 'spark'
    dot.style.left = `${x}px`
    dot.style.top = `${y}px`
    document.body.appendChild(dot)
    const a = (i / count) * Math.PI * 2
    dot.animate(
      [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * reach}px), calc(-50% + ${Math.sin(a) * reach}px)) scale(0)`, opacity: 0 },
      ],
      { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' },
    ).onfinish = () => dot.remove()
  }
}
