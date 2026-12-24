/**
 * The living portrait. The real photo on a gently curved surface, plus thousands of dots cut from the same photo:
 *   1. arrive: the dots fly in and draw the face
 *   2. scan:   a lime line passes and turns the dots into the photo
 *   3. scroll: the photo breaks back into dots, and they become the first number of the next scene
 * All movement happens on the graphics card; JavaScript only sends a few numbers per frame.
 */
const COMMON = `precision highp float;
uniform vec4 B; uniform vec3 V; uniform vec2 R; uniform vec3 L; uniform float S; uniform float Q; uniform float A;
float deep(vec2 u){ vec2 q=(u-vec2(.49,.42))/vec2(.3,.36); return exp(-dot(q,q)*1.1)+smoothstep(.62,.95,u.y)*.45; }
vec2 spot(vec2 u){ return B.xy+u*B.zw+(deep(u)-.45)*B.z*.5*R; }
vec4 clip(vec2 p){ return vec4(p.x/V.x*2.-1.,1.-p.y/V.y*2.,0.,1.); }
float shape(vec2 u){ return (1.-smoothstep(.6,1.,length((u-vec2(.5,.47))/vec2(.5,.52))))*(1.-smoothstep(.72,.97,u.y)); }
float lens(vec2 p){ return L.z*(1.-smoothstep(10.,150.,distance(p,L.xy))); }
float cover(vec2 u,vec2 p){ return shape(u)*smoothstep(0.,.14,S-u.y)*(1.-smoothstep(0.,.3,Q*1.5-.1-u.y*.35))*(1.-.8*lens(p)); }
`
const PHOTO_V = `${COMMON}attribute vec2 u; varying vec2 k; varying vec2 p; void main(){ k=u; p=spot(u); gl_Position=clip(p); }`
// where the photo is only partly there it turns into a halftone: growing dots, never a blurry fade
const PHOTO_F = `${COMMON}uniform sampler2D T; varying vec2 k; varying vec2 p;
void main(){ float c=cover(k,p); vec2 g=fract(k*vec2(84.,105.))-.5; float r=c*.95; float a=smoothstep(r,r-.14,length(g))*step(.01,c);
float line=exp(-abs(S-.02-k.y)*110.)*shape(k)*step(S,1.2);
gl_FragColor=(vec4(texture2D(T,k).rgb*a,a)+vec4(.851,1.,.263,.6)*line*.8)*A; }`
const DOTS_V = `${COMMON}attribute vec2 u; attribute vec4 c; attribute vec2 r; attribute vec2 to;
uniform float F; uniform float t; uniform float Z; uniform vec3 O; uniform float M; uniform float W; varying vec4 k;
float ease(float x){ x=clamp(x,0.,1.); return x*x*(3.-2.*x); }
void main(){
  vec2 home=spot(u); float cov=cover(u,home); float edge=1.-shape(u); float ang=r.x*6.283; float l=lens(home);
  vec2 p=home+vec2(cos(ang+t*.5),sin(ang*3.+t*.4))*edge*edge*(8.+r.y*44.);
  p+=vec2(cos(ang),sin(ang))*l*r.y*7.; // under the pointer the dots stir but stay in place: never a hole in the face
  float in_=ease(F*1.6-r.y*.6); float spin=ang+(1.-in_)*2.4;
  p=mix(B.xy+B.zw*.5+vec2(cos(spin),sin(spin)*.8)*(.35+r.y)*V.y*.75,p,in_);
  float go=ease(Q*1.9-.45-r.y*.45)*M; float fly=sin(go*3.1416);
  p=mix(p,O.xy+to*O.z,go)+vec2(cos(ang*2.+go*3.),sin(ang*2.+go*3.))*fly*(30.+r.y*B.z*.32);
  gl_Position=clip(p);
  float scan=exp(-abs(S-u.y)*26.)*step(S,1.2)*step(.0001,S);
  float s=Z*(.75+r.y*.5)*(1.+scan*.6);
  gl_PointSize=max(1.,s*V.z);
  // before the scan the face is a hologram in the site's own colours; real skin colour only comes from the real photo
  float lum=dot(c.rgb,vec3(.3,.59,.11));
  vec3 holo=mix(vec3(.13,.16,.55),vec3(.66,.72,1.),smoothstep(.07,.7,lum));
  vec3 col=mix(c.rgb+vec3(.02,.03,.1),holo,smoothstep(.25,.7,shape(u))*(1.-cov));
  col=mix(col,vec3(.576,.627,1.),max(go,edge*.45));
  col=mix(col,vec3(.851,1.,.263),max(scan,step(.93,r.x)*edge*.8));
  // around the head the dots stay on top of the photo's plain background, so no oval edge shows
  float around=smoothstep(1.02,1.4,length((u-vec2(.49,.41))/vec2(.27,.34)))*(1.-smoothstep(.52,.66,u.y));
  float rim=1.-smoothstep(.95,1.4,length((u-.5)/vec2(.5,.52))+r.y*.25-.12);
  float calmTop=.25+.75*smoothstep(50.,130.,p.y);
  float a=max(1.-smoothstep(.55,.95,cov),around*.75)*calmTop*rim*mix(1.,W,smoothstep(.12,.4,Q))*mix(1.,.3+.7*r.y*(1.-edge*.55),edge)*(.2+.8*in_)*(1.-fly*.45)*(1.-smoothstep(.84,1.,Q));
  k=vec4(col,a*A);
}`
const DOTS_F = `precision mediump float; varying vec4 k; void main(){ float a=smoothstep(.5,.36,length(gl_PointCoord-.5))*k.a; gl_FragColor=vec4(k.rgb*a,a); }`

export type PortraitFrame = {
  /** photo rectangle, canvas size, first number (centre + scale), all in CSS pixels */
  box: { x: number; y: number; w: number; h: number }
  view: { w: number; h: number; dpr: number }
  number: { x: number; y: number; size: number }
  tiltX: number
  tiltY: number
  lens: { x: number; y: number; power: number }
  /** 0 → 1: dots arrive, scan line passes, page scrolls to the next scene */
  arrive: number
  scan: number
  leave: number
  alpha: number
  time: number
  /** 0 = nothing travels or drifts */
  motion: number
  /** how bright the dots stay while text passes over them */
  under: number
  /** share of the dots to draw */
  share: number
}

export type Portrait3d = { draw: (f: PortraitFrame) => void; stop: () => void }

export function createPortrait(gl: WebGLRenderingContext, img: HTMLImageElement, count: number, number: { p: Float32Array; n: number; dot: number }): Portrait3d | null {
  const link = (v: string, f: string) => {
    const program = gl.createProgram()!
    for (const [type, code] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]] as const) {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, code)
      gl.compileShader(sh)
      gl.attachShader(program, sh)
      gl.deleteShader(sh)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (import.meta.env.DEV) console.warn('portrait shader', gl.getProgramInfoLog(program))
      return null
    }
    const seen = new Map<string, WebGLUniformLocation | null>()
    return { program, at: (n: string) => (seen.has(n) ? seen.get(n)! : (seen.set(n, gl.getUniformLocation(program, n)), seen.get(n)!)) }
  }
  const photo = link(PHOTO_V, PHOTO_F)
  const dots = link(DOTS_V, DOTS_F)
  if (!photo || !dots) return null

  // colours of the dots, read once from a small copy
  const small = document.createElement('canvas')
  small.width = 200
  small.height = 250
  const c2 = small.getContext('2d', { willReadFrequently: true })!
  c2.drawImage(img, 0, 0, 200, 250)
  const px = c2.getImageData(0, 0, 200, 250).data

  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  // an even grid with a little disorder, then shuffled: drawing fewer dots thins the whole face evenly
  const cols = Math.round(Math.sqrt(count * 0.8))
  const rows = Math.round(count / cols)
  const order = Array.from({ length: cols * rows }, (_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const total = order.length
  const STRIDE = 28
  const data = new ArrayBuffer(total * STRIDE)
  const f32 = new Float32Array(data)
  const u8 = new Uint8Array(data)
  order.forEach((cell, i) => {
    const u = ((cell % cols) + 0.5 + (rnd() - 0.5) * 0.7) / cols
    const v = (Math.floor(cell / cols) + 0.5 + (rnd() - 0.5) * 0.7) / rows
    const o = (Math.floor(v * 250) * 200 + Math.floor(u * 200)) * 4
    const w = i * 7
    f32[w] = u
    f32[w + 1] = v
    u8.set([px[o], px[o + 1], px[o + 2], 255], i * STRIDE + 8)
    f32[w + 3] = rnd()
    f32[w + 4] = rnd()
    const k = i % number.n
    f32[w + 5] = number.p[k * 2] + (rnd() - 0.5) * number.dot
    f32[w + 6] = number.p[k * 2 + 1] + (rnd() - 0.5) * number.dot
  })
  const dotBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, dotBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)

  // the curved surface: a plain grid, bent in the shader
  const NX = 32
  const NY = 40
  const mesh: number[] = []
  for (let y = 0; y < NY; y++)
    for (let x = 0; x < NX; x++) {
      const a = x / NX, b = y / NY, c = (x + 1) / NX, d = (y + 1) / NY
      mesh.push(a, b, c, b, a, d, a, d, c, b, c, d)
    }
  const meshBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, meshBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW)

  const texture = gl.createTexture()
  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
    gl.texParameteri(gl.TEXTURE_2D, k, v)

  const bind = (program: WebGLProgram, buffer: WebGLBuffer | null, stride: number, parts: [string, number, number, boolean, number][]) => {
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    for (const [name, size, type, norm, offset] of parts) {
      const at = gl.getAttribLocation(program, name)
      gl.enableVertexAttribArray(at)
      gl.vertexAttribPointer(at, size, type, norm, stride, offset)
    }
    return () => parts.forEach(([name]) => gl.disableVertexAttribArray(gl.getAttribLocation(program, name)))
  }
  const shared = (p: typeof photo, f: PortraitFrame) => {
    gl.uniform4f(p.at('B'), f.box.x, f.box.y, f.box.w, f.box.h)
    gl.uniform3f(p.at('V'), f.view.w, f.view.h, f.view.dpr)
    gl.uniform2f(p.at('R'), f.tiltX, f.tiltY)
    gl.uniform3f(p.at('L'), f.lens.x, f.lens.y, f.lens.power)
    gl.uniform1f(p.at('S'), f.scan)
    gl.uniform1f(p.at('Q'), f.leave)
    gl.uniform1f(p.at('A'), f.alpha)
  }

  return {
    draw: (f) => {
      if (f.scan > 0 && f.leave < 0.65) {
        const done = bind(photo.program, meshBuffer, 8, [['u', 2, gl.FLOAT, false, 0]])
        shared(photo, f)
        gl.drawArrays(gl.TRIANGLES, 0, mesh.length / 2)
        done()
      }
      const done = bind(dots.program, dotBuffer, STRIDE, [
        ['u', 2, gl.FLOAT, false, 0],
        ['c', 4, gl.UNSIGNED_BYTE, true, 8],
        ['r', 2, gl.FLOAT, false, 12],
        ['to', 2, gl.FLOAT, false, 20],
      ])
      shared(dots, f)
      gl.uniform1f(dots.at('F'), f.arrive)
      gl.uniform1f(dots.at('t'), f.time)
      gl.uniform1f(dots.at('Z'), (f.box.w / cols) * 0.98 / Math.sqrt(f.share))
      gl.uniform3f(dots.at('O'), f.number.x, f.number.y, f.number.size)
      gl.uniform1f(dots.at('M'), f.motion)
      gl.uniform1f(dots.at('W'), f.under)
      gl.drawArrays(gl.POINTS, 0, Math.floor(total * f.share))
      done()
    },
    stop: () => {
      gl.deleteBuffer(dotBuffer)
      gl.deleteBuffer(meshBuffer)
      gl.deleteTexture(texture)
      gl.deleteProgram(photo.program)
      gl.deleteProgram(dots.program)
    },
  }
}
