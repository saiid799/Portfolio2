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
 * The site's soundscape. Deliberately not music: no notes, melody or rhythm, only filtered noise
 * (a deep rumble and moving air, like standing inside a ship) plus a soft rush now and then.
 */
let bed: { out: GainNode; nodes: AudioScheduledSourceNode[]; timer: number } | null = null
let noise: AudioBuffer | null = null

function noiseBuffer(c: AudioContext) {
  if (noise) return noise
  noise = c.createBuffer(1, c.sampleRate * 6, c.sampleRate)
  const d = noise.getChannelData(0)
  let last = 0
  for (let i = 0; i < d.length; i++) {
    // part "brown" (rumble), part white (air)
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

/** A passing rush of air: used when travelling between sections and through the portal. */
export function whoosh(strength = 0.25, seconds = 1.1) {
  if (!soundOn() || !ctx || ctx.state !== 'running') return
  const t = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = noiseBuffer(ctx)
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 1.4
  filter.frequency.setValueAtTime(180, t)
  filter.frequency.exponentialRampToValueAtTime(2600, t + seconds * 0.6)
  filter.frequency.exponentialRampToValueAtTime(300, t + seconds)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(strength * 0.6, t + seconds * 0.5)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + seconds)
  const pan = ctx.createStereoPanner()
  pan.pan.setValueAtTime(-0.6, t)
  pan.pan.linearRampToValueAtTime(0.6, t + seconds)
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
    out.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 3)
    out.connect(ctx.destination)
    const nodes = [
      ...layer(ctx, out, 'lowpass', 160, 0.9, 60, 0.05), // deep rumble
      ...layer(ctx, out, 'bandpass', 700, 0.22, 320, 0.08), // moving air
      ...layer(ctx, out, 'highpass', 4200, 0.05, 1500, 0.03), // faint shimmer of static
    ]
    const timer = window.setInterval(() => {
      if (!document.hidden && Math.random() < 0.5) whoosh(0.05, 2.5)
    }, 9000)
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
  // [frequency, start (s), length (s), end frequency]
  tap: [[620, 0, 0.05, 420]],
  open: [[330, 0, 0.16, 660]],
  right: [[660, 0, 0.1, 660], [880, 0.09, 0.16, 880]],
  wrong: [[220, 0, 0.18, 150]],
}

export function play(name: keyof typeof sounds) {
  if (!soundOn()) return
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    for (const [from, at, len, to] of sounds[name]) {
      const t = ctx.currentTime + at
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.setValueAtTime(from, t)
      osc.frequency.exponentialRampToValueAtTime(to, t + len)
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.032, t + 0.008)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
      osc.connect(gain).connect(ctx.destination)
      osc.start(t)
      osc.stop(t + len + 0.02)
    }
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
