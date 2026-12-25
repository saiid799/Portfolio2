/**
 * The 685 dots. Hand-made perspective, no 3D library. All dots go to the graphics card in one call (WebGL);
 * devices without it get the same picture from a plain 2D canvas.
 * formation 0 = drifting cloud behind the hero, 1 = "500", 2 = "0", 3 = "685", 4 = check mark.
 */
import { createPortrait, type Portrait3d } from './portrait3d'

export const COUNT = 685
const VULNERABLE = 446 // of 685, mcp-vulnbench README
const LAST = 4

type Shape = { p: Float32Array; n: number; w: number; dot: number }

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const smooth = (t: number) => t * t * (3 - 2 * t)

function pick(draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, n: number): Shape {
  const W = 900
  const H = 340
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const c = cv.getContext('2d', { willReadFrequently: true })!
  draw(c, W, H)
  const a = c.getImageData(0, 0, W, H).data
  let pts: [number, number][] = []
  let step = 26
  for (; step > 3; step -= 0.25) {
    pts = []
    let row = 0
    for (let y = 2; y < H; y += step * 0.88, row++)
      for (let x = 2 + (row % 2) * step * 0.5; x < W; x += step) if (a[((y | 0) * W + (x | 0)) * 4 + 3] > 140) pts.push([x, y])
    if (pts.length >= n) break
  }
  const chosen = Array.from({ length: n }, (_, i) => pts[Math.floor((i * pts.length) / n)])
  // neighbours in the cloud stay neighbours in the number, so the swarm sweeps instead of exploding
  chosen.sort((q, r) => q[0] - r[0] || q[1] - r[1])
  const xs = chosen.map((q) => q[0])
  const ys = chosen.map((q) => q[1])
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys)
  const h = y1 - y0
  const p = new Float32Array(n * 2)
  chosen.forEach(([x, y], i) => {
    p[i * 2] = (x - (x0 + x1) / 2) / h
    p[i * 2 + 1] = (y - (y0 + y1) / 2) / h
  })
  return { p, n, w: (x1 - x0) / h, dot: step / h }
}

const text = (s: string) => (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.font = '800 330px "Inter Tight Variable", Arial, sans-serif'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.fillText(s, w / 2, h / 2 + 12)
}
const check = (c: CanvasRenderingContext2D, w: number, h: number) => {
  c.lineWidth = 74
  c.lineCap = c.lineJoin = 'round'
  c.beginPath()
  c.moveTo(w / 2 - 150, h * 0.52)
  c.lineTo(w / 2 - 45, h * 0.82)
  c.lineTo(w / 2 + 160, h * 0.16)
  c.stroke()
}

function sprite(color: string) {
  const cv = document.createElement('canvas')
  cv.width = cv.height = 48
  const c = cv.getContext('2d')!
  const g = c.createRadialGradient(24, 24, 0, 24, 24, 24)
  g.addColorStop(0, color)
  g.addColorStop(0.4, color)
  g.addColorStop(0.5, `${color}38`)
  g.addColorStop(1, `${color}00`)
  c.fillStyle = g
  c.fillRect(0, 0, 48, 48)
  return cv
}

/** Draws `n` dots from a flat list of x, y, size, alpha, lime (CSS pixels). */
type Painter = { gl?: WebGLRenderingContext; resize: (w: number, h: number, dpr: number) => void; paint: (dots: Float32Array, n: number) => void; stop: () => void }

function gpuPainter(canvas: HTMLCanvasElement): Painter | null {
  // Frames are skipped on purpose (calm mode, slow devices). Safari can show an empty canvas then, so it keeps the
  // last picture. Only Safari: in Chrome this costs about a third of the frame rate on slow phones.
  const preserveDrawingBuffer = navigator.vendor.startsWith('Apple')
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, preserveDrawingBuffer, failIfMajorPerformanceCaveat: true })
  if (!gl) return null
  const program = gl.createProgram()!
  const add = (type: number, code: string) => {
    const sh = gl.createShader(type)!
    gl.shaderSource(sh, code)
    gl.compileShader(sh)
    gl.attachShader(program, sh)
    gl.deleteShader(sh)
  }
  add(gl.VERTEX_SHADER, `attribute vec3 d; attribute vec2 c; uniform vec3 v; varying vec2 k;
void main(){ k=c; gl_Position=vec4(d.x/v.x*2.-1.,1.-d.y/v.y*2.,0.,1.); gl_PointSize=d.z*v.z; }`)
  add(gl.FRAGMENT_SHADER, `precision mediump float; varying vec2 k;
void main(){ float r=length(gl_PointCoord-.5)*2.; float a=(smoothstep(.48,.36,r)+.22*smoothstep(1.,.4,r)*step(.36,r))*k.x;
gl_FragColor=vec4(mix(vec3(.576,.627,1.),vec3(.851,1.,.263),k.y)*min(a,1.),min(a,1.)); }`)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null
  const buffer = gl.createBuffer()
  const view = gl.getUniformLocation(program, 'v')
  gl.useProgram(program)
  const d = gl.getAttribLocation(program, 'd')
  const c = gl.getAttribLocation(program, 'c')
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  return {
    gl,
    resize: (w, h, dpr) => {
      gl.useProgram(program)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform3f(view, w, h, dpr)
    },
    paint: (dots, n) => {
      gl.clear(gl.COLOR_BUFFER_BIT)
      // set every time: the portrait shares this canvas and uses its own program
      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.enableVertexAttribArray(d)
      gl.enableVertexAttribArray(c)
      gl.vertexAttribPointer(d, 3, gl.FLOAT, false, 20, 0)
      gl.vertexAttribPointer(c, 2, gl.FLOAT, false, 20, 12)
      gl.bufferData(gl.ARRAY_BUFFER, dots, gl.DYNAMIC_DRAW)
      gl.drawArrays(gl.POINTS, 0, n)
    },
    stop: () => {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}

function plainPainter(canvas: HTMLCanvasElement): Painter | null {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const blue = sprite('#93a0ff')
  const lime = sprite('#d9ff43')
  let W = 0
  let H = 0
  return {
    resize: (w, h, dpr) => {
      W = w
      H = h
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    },
    paint: (dots, n) => {
      ctx.clearRect(0, 0, W, H)
      for (let i = 0; i < n * 5; i += 5) {
        const s = dots[i + 2]
        ctx.globalAlpha = dots[i + 3]
        ctx.drawImage(dots[i + 4] > 0.5 ? lime : blue, dots[i] - s / 2, dots[i + 1] - s / 2, s, s)
      }
    },
    stop: () => {},
  }
}

type Options = {
  canvas: HTMLCanvasElement
  /** the wrapper the canvas sticks inside, and the scene that starts after the hero */
  stage: HTMLElement
  scene: HTMLElement
  /** no travelling dots: shapes cross-fade, and it draws only when the page moves */
  calm: boolean
  lite: boolean
  /** the plain photo in the page: shown until the living portrait takes over, and whenever it cannot */
  photo: HTMLImageElement | null
  onStep: (step: number) => void
}

export function startDots({ canvas, stage, scene, calm, lite, photo, onStep }: Options) {
  const painter = gpuPainter(canvas) ?? plainPainter(canvas)
  if (!painter) return () => {}
  const list = new Float32Array(COUNT * 5)
  let shapes: Shape[] = []
  let portrait: Portrait3d | null = null
  let bornAt = 0 // start of the arrival; -1 = skip it
  let face = { x: 0, y: 0, w: 0, h: 0 }
  let ratio = 1

  // a fixed cloud (seeded, so it never jumps between visits), ordered left to right like the shapes
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const cloud = Array.from({ length: COUNT }, () => ({ x: rnd() * 1.16 - 0.58, y: rnd() * 1.1 - 0.55, z: rnd() * 2 - 1, r: rnd() })).sort((a, b) => a.x - b.x)

  /** 2 = full, 1 = lower resolution, 0 = also holds still between scrolls. Drops when frames arrive late. */
  let quality = 2
  let late = 0
  let W = 0, H = 0, sceneTop = 1, stepPx = 1, box = { x: 0, y: 0, w: 1, h: 1 }
  const measure = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, quality === 2 ? (lite ? 1.5 : 2) : lite ? 1.25 : 1)
    ratio = dpr
    W = canvas.clientWidth
    H = canvas.clientHeight
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    painter.resize(W, H, dpr)
    settled = false // resizing wipes the canvas, so it must be drawn again
    sceneTop = scene.offsetTop
    if (photo) {
      const a = photo.getBoundingClientRect()
      const b = stage.getBoundingClientRect()
      face = { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height }
    }
    const view = (scene.firstElementChild as HTMLElement).offsetHeight
    stepPx = (scene.offsetHeight - view) / LAST
    const wide = W >= 1024 || W > H * 1.25
    const rtl = document.documentElement.dir === 'rtl'
    box = wide
      ? { x: W * (rtl ? 0.31 : 0.69), y: view * 0.5, w: W * 0.46, h: view * 0.44 }
      : { x: W * 0.5, y: view * 0.35, w: W * 0.82, h: view * 0.34 }
  }

  /** where the scroll says we are: 0 … 4, resting on each whole number */
  const target = () => {
    const y = -stage.getBoundingClientRect().top
    if (y < sceneTop) return smooth(clamp((y / sceneTop - 0.3) / 0.7))
    const u = (y - sceneTop) / stepPx
    const k = Math.floor(u)
    return Math.min(LAST, 1 + k + smooth(clamp((u - k - 0.55) / 0.45)))
  }

  /** 0 → 1 while the hero scrolls away */
  const leaving = () => clamp(-stage.getBoundingClientRect().top / sceneTop)

  let g = 0
  let q = 0
  let heat = 0 // how fast the pointer moves: the photo opens under it and heals when it rests
  let step = -1
  let px = -9999, py = -9999, mx = 0, my = 0, tx = 0, ty = 0
  let cosA = 1, sinA = 0, cosB = 1, sinB = 0
  const out = { x: 0, y: 0, s: 0, a: 0, l: 0 }

  const place = (f: number, i: number, time: number) => {
    const d = cloud[i]
    const shape = f > 0 ? shapes[f - 1] : null
    if (!shape || i >= shape.n) {
      const depth = 1 / (1.5 + d.z * 0.6)
      out.x = W / 2 + (d.x * W + Math.sin(time * 0.11 + d.r * 40) * 22 + tx * 34 * d.z) * depth * 1.45
      out.y = H / 2 + (d.y * H + Math.cos(time * 0.13 + d.r * 60) * 22 + ty * 34 * d.z) * depth * 1.45
      out.s = (2.2 + d.r * 3.4) * depth * 2
      out.a = ((shape ? 0.1 : 0.2) + d.r * (shape ? 0.12 : 0.55)) * (W < 768 ? 0.6 : 1)
      out.l = i % 9 ? 0 : 1
      return
    }
    const size = Math.min(box.w / shape.w, box.h)
    const z0 = d.z * 0.09
    const x0 = shape.p[i * 2]
    const y0 = shape.p[i * 2 + 1]
    const x1 = x0 * cosA + z0 * sinA
    const z1 = z0 * cosA - x0 * sinA
    const y1 = y0 * cosB - z1 * sinB
    const k = 1 / (1 + z1 * 0.34)
    out.x = box.x + x1 * size * k
    out.y = box.y + y1 * size * k
    out.s = shape.dot * size * 1.72 * k
    out.a = clamp(0.92 - z1 * 0.5, 0.45, 1)
    // the third number is coloured by its real split: 446 vulnerable (blue), 239 clean (lime)
    out.l = f === 2 || f === 4 ? 1 : f === 3 ? ((i * 239) % COUNT < COUNT - VULNERABLE ? 1 : 0) : 0
  }

  const draw = (time: number) => {
    const turn = Math.sin(time * 0.45) * 0.22 + tx * 0.5
    const tilt = Math.cos(time * 0.38) * 0.07 + ty * 0.25
    cosA = Math.cos(turn)
    sinA = Math.sin(turn)
    cosB = Math.cos(tilt)
    sinB = Math.sin(tilt)
    let n = 0
    const from = calm ? Math.round(g) : Math.min(LAST - 1, Math.floor(g))
    const t = calm ? 0 : g - from
    const fade = calm ? clamp(1 - Math.abs(g - from) * 2.2) : 1
    for (let i = 0; i < COUNT; i++) {
      place(from, i, time)
      let { x, y, s, a, l } = out
      if (t > 0) {
        const d = cloud[i]
        const own = smooth(clamp(t * 1.5 - d.r * 0.5))
        place(from + 1, i, time)
        const arc = Math.sin(own * Math.PI) * 70 * (d.z + 0.3)
        x += (out.x - x) * own + arc
        y += (out.y - y) * own - arc * 0.6
        s += (out.s - s) * own
        a += (out.a - a) * own
        l += (out.l - l) * own
      }
      // dots make room for the pointer
      const dx = x - mx
      const dy = y - my
      const near = dx * dx + dy * dy
      if (near < 14400) {
        const q = Math.sqrt(near) || 1
        const push = (1 - q / 120) ** 2 * 46
        x += (dx / q) * push
        y += (dy / q) * push
      }
      a *= fade
      if (a < 0.02 || x < -s || x > W + s || y < -s || y > H + s) continue
      list[n * 5] = x
      list[n * 5 + 1] = y
      list[n * 5 + 2] = s
      list[n * 5 + 3] = a
      list[n * 5 + 4] = l
      n++
    }
    painter.paint(list, n)
    if (portrait && q < 1) {
      const age = calm || bornAt < 0 ? 99 : (performance.now() - bornAt) / 1000
      const size = shapes[0] ? Math.min(box.w / shapes[0].w, box.h) : 1
      const sway = calm ? 0 : Math.sin(time * 0.5)
      portrait.draw({
        box: face,
        view: { w: W, h: H, dpr: ratio },
        number: { x: box.x, y: box.y, size },
        tiltX: -tx * 0.2 + sway * 0.022,
        tiltY: -ty * 0.13 + (calm ? 0 : Math.cos(time * 0.4) * 0.012),
        lens: { x: mx, y: my, power: heat },
        arrive: 1 - (1 - clamp(age / 1.9)) ** 3,
        scan: age > 4 ? 2 : clamp((age - 1.35) / 1.5) * 1.25,
        leave: calm ? 0 : q,
        alpha: calm ? clamp(1 - q * 2.4) : 1,
        time,
        motion: calm ? 0 : 1,
        under: W >= 1024 ? 1 : 0.4,
        share: quality === 2 ? 1 : 0.6,
      })
    }
  }

  const report = () => {
    const next = g < 0.62 ? 0 : Math.round(g)
    if (next !== step) onStep((step = next))
  }

  let raf = 0
  let odd = false
  let settled = false
  let prev = 0
  let visible = true
  const frame = (now: number) => {
    raf = 0
    const gap = now - prev
    const dt = Math.min(0.05, gap / 1000 || 0.016)
    prev = now
    // sustained lateness only: one hiccup does not count
    if (!calm && gap < 400) {
      late = Math.max(0, late + (gap > 25 ? 1 : -1))
      if (late > 45 && quality > 0) {
        quality--
        late = 0
        measure()
      }
    }
    const to = target()
    const away = leaving()
    if (calm) {
      g = to
      q = away
    } else {
      q += (away - q) * (1 - Math.exp(-dt * 9))
      if (away === 1 && q > 0.997) q = 1
      heat = clamp(heat * Math.exp(-dt * 2.2) + Math.min(0.12, Math.hypot(px - mx, py - my) / 900))
      g += (to - g) * (1 - Math.exp(-dt * 9))
      const k = 1 - Math.exp(-dt * 7)
      mx += (px - mx) * k
      my += (py - my) * k
      if (px > -999) {
        tx += ((px / W - 0.5) - tx) * k
        ty += ((py / H - 0.5) - ty) * k
      }
    }
    report()
    odd = !odd
    const arriving = !!portrait && bornAt > 0 && now - bornAt < 4000
    const resting = Math.abs(to - g) < 0.002 && Math.abs(away - q) < 0.002 && !arriving
    const skip = !calm && resting && (quality === 0 ? settled : lite && odd)
    settled = resting
    if (!skip) draw(calm ? 0 : now / 1000)
    if (!calm) play()
  }
  const play = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame)
  }

  const resize = new ResizeObserver(() => {
    measure()
    play()
  })
  const seen = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    prev = performance.now()
    play()
  })
  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    if (px < -999) {
      mx = e.clientX
      my = e.clientY
    }
    px = e.clientX
    py = e.clientY
  }

  mx = my = -9999
  measure()
  const build = () => {
    shapes = [pick(text('500'), 500), pick(text('0'), COUNT), pick(text('685'), COUNT), pick(check, COUNT)]
    play()
  }
  /** swap the plain photo for the living one */
  const raise = async () => {
    if (!photo || !painter.gl) return
    await photo.decode().catch(() => {})
    if (stopped || !photo.naturalWidth) return
    portrait = createPortrait(painter.gl, photo, lite ? 3500 : 17000, shapes[0])
    if (!portrait) return
    measure()
    // the photo is already on screen (slow network) or the hero has passed: no arrival, just take its place
    const shown = Number(getComputedStyle(photo).opacity) > 0.05
    bornAt = calm || shown || q > 0.1 ? -1 : performance.now()
    photo.dataset.live = ''
    settled = false
    play()
  }
  const lost = () => {
    portrait = null
    if (photo) delete photo.dataset.live
  }
  canvas.addEventListener('webglcontextlost', lost)
  let stopped = false
  // the numbers are cut from the heading font, so wait for it (a fallback is fine if it never comes)
  Promise.race([document.fonts?.load('800 100px "Inter Tight Variable"', '0568'), new Promise((r) => setTimeout(r, 2500))])
    .catch(() => {})
    .then(() => {
      if (stopped) return
      build()
      g = target()
      q = leaving()
      canvas.classList.add('is-on')
      void raise()
    })
  resize.observe(stage)
  resize.observe(canvas)
  seen.observe(stage)
  document.addEventListener('visibilitychange', play)
  if (calm) window.addEventListener('scroll', play, { passive: true })
  else window.addEventListener('pointermove', move, { passive: true })

  return () => {
    stopped = true
    canvas.removeEventListener('webglcontextlost', lost)
    portrait?.stop()
    lost()
    painter.stop()
    cancelAnimationFrame(raf)
    visible = false
    resize.disconnect()
    seen.disconnect()
    document.removeEventListener('visibilitychange', play)
    window.removeEventListener('scroll', play)
    window.removeEventListener('pointermove', move)
  }
}
