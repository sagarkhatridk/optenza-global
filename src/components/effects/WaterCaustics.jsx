import { useEffect, useRef } from 'react'

// Underwater scene for the home hero ("marine and algae", 29 Dec 2026). Our own WebGL fragment shader, no library:
// pale water lit from the surface (caustic light web + slanting light shafts), golden kelp ribbons swaying from the
// seabed (a faint back layer for depth, a brighter front layer on the right), rising bubbles and drifting particles.
// The kelp leans away from the pointer and the current picks up while the page scrolls. The upper left stays open
// water so the headline keeps its contrast. Decorative only (aria-hidden).
// Cost controls: renders at half resolution, ~30 fps, pauses when off screen or the tab is hidden.
// Fallbacks: no WebGL or no JavaScript → the CSS gradient on the wrapper; reduced motion → one still frame.

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uRipple;  // caustic ripple: xy in caustic space, z strength 0..1
uniform vec3 uPointer; // kelp push: xy in scene space (x 0..aspect, y 0..1 from the bottom), z strength 0..1
uniform float uCurrent; // 1 = calm; rises while scrolling
uniform vec3 uShallow;  // --water-shallow (index.css)
uniform vec3 uDeep;     // --water-deep

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float hash2(vec2 v) { return fract(sin(dot(v, vec2(127.1, 311.7))) * 43758.5453); }
float band(float lo, float hi, float x) { return smoothstep(lo, hi, x); }
float web(vec2 q, float t) {
  float c = 0.0;
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    q += vec2(sin(q.y * 1.6 + t * (0.55 + 0.12 * f) + f), cos(q.x * 1.4 - t * (0.47 + 0.1 * f) - f)) * 0.46;
    c += 1.0 / (1.0 + 85.0 * abs(sin(q.x) * sin(q.y)));
  }
  return c * 0.25;
}
// Front kelp positions, as a share of the width: between the headline and the photo, at the right edge, and low on
// the left (the photo card covers 0.59–0.93 on desktop).
float frontX(int i) {
  if (i == 0) return 0.535;
  if (i == 1) return 0.565;
  if (i == 2) return 0.95;
  if (i == 3) return 0.985;
  if (i == 4) return 0.77;
  if (i == 5) return 0.012;
  return 0.04;
}
// One kelp ribbon rooted at (x0, 0): x = coverage, y = distance from the midrib (0 centre .. 1 edge).
vec2 blade(vec2 p, float x0, float h, float wid, float ph, float lean, float t, float soft) {
  float s = p.y / h;
  if (s < 0.0 || s > 1.0) return vec2(0.0);
  float sway = (sin(t * 0.7 + ph + p.y * 2.4) * 0.07 + sin(t * 1.25 + ph * 1.9 + p.y * 5.0) * 0.025) * uCurrent;
  float cx = x0 + (sway + lean) * s * s;
  vec2 dp = vec2(cx, p.y) - uPointer.xy;
  cx += sign(dp.x) * uPointer.z * 0.1 * exp(-dot(dp, dp) * 10.0) * s;
  float w = wid * band(0.02, 0.16, s) * (1.0 - band(0.8, 1.0, s)); // long ribbon, tapering at both ends
  w *= 1.0 + 0.09 * sin(p.y * 95.0 + t * 2.2 + ph * 3.0) + 0.05 * sin(p.y * 31.0 - t * 1.1 + ph); // ruffled edge
  w += 0.0018;                                                       // the stipe at the root
  float d = abs(p.x - cx);
  return vec2(1.0 - band(w - soft, w + soft, d), clamp(d / w, 0.0, 1.0));
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float a = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * a, uv.y);
  float t = uTime;
  float hmax = a > 1.0 ? 1.0 : 0.5; // narrow screens: text runs full width, so the kelp stays low

  // Water: bright under the surface, deeper toward the lower right.
  vec3 col = mix(uDeep, uShallow, band(-0.1, 1.0, uv.y * 0.85 + (1.0 - uv.x) * 0.25));

  // Caustic light web near the surface, with the pointer ripple.
  vec2 q = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 3.0;
  vec2 dq = q - uRipple.xy;
  float r = length(dq);
  q += dq / (r + 0.001) * sin(r * 9.0 - t * 3.5) * 0.09 * uRipple.z * exp(-r * 1.1);
  float k = band(0.12, 0.62, web(q, t * 0.42) * 0.8 + web(q * 1.3 + 2.7, t * 0.48) * 0.55);
  col = mix(col, vec3(1.0, 1.0, 0.985), k * 0.5 * band(0.2, 1.0, uv.y));

  // Light shafts slanting down from the surface.
  float xr = p.x + (1.0 - uv.y) * 0.45;
  float shafts = pow(0.5 + 0.5 * sin(xr * 7.0 + sin(t * 0.21) * 1.5), 6.0)
               + 0.6 * pow(0.5 + 0.5 * sin(xr * 13.0 - t * 0.17 + 1.3), 8.0);
  shafts *= band(0.0, 1.0, uv.y) * 0.2;
  col += vec3(1.0, 0.98, 0.9) * shafts;

  // Back kelp: faint and soft, taking the colour of the water.
  for (int i = 0; i < 6; i++) {
    float f = float(i);
    vec2 b = blade(p, (0.08 + 0.17 * f + 0.06 * (hash(f + 11.0) - 0.5)) * a, (0.5 + 0.4 * hash(f + 3.0)) * hmax,
                   0.022 + 0.015 * hash(f + 5.0), f * 2.3 + 1.0, (hash(f + 9.0) - 0.5) * 0.15, t * 0.8, 0.01);
    col = mix(col, mix(vec3(0.45, 0.52, 0.42), uDeep, 0.35), b.x * 0.26);
  }
  // Front kelp: golden and translucent, brighter where the light reaches it.
  for (int i = 0; i < 7; i++) {
    float f = float(i);
    float x0 = frontX(i) * a;
    float h = i < 5 ? (0.7 + 0.28 * hash(f + 13.0)) * hmax : (0.34 + 0.1 * hash(f + 13.0)) * hmax;
    float lean = i < 2 ? 0.05 : (i < 5 ? -0.1 : 0.08);
    vec2 b = blade(p, x0, h, 0.02 + 0.014 * hash(f + 17.0), f * 1.7, lean, t, 0.003);
    // Translucent: light passes through the thin edges and the parts near the surface; fine lengthwise veins.
    float lit = clamp(0.45 + 0.5 * uv.y + shafts * 1.5, 0.0, 1.2);
    float veins = 0.9 + 0.1 * sin(b.y * 18.0 + p.y * 3.0);
    vec3 kc = mix(vec3(0.36, 0.27, 0.07), vec3(0.88, 0.7, 0.3), clamp(lit * (0.75 + 0.35 * b.y), 0.0, 1.0)) * veins;
    kc = mix(kc, vec3(0.96, 0.88, 0.6), (1.0 - band(0.0, 0.1, b.y)) * 0.25); // midrib
    col = mix(col, kc, b.x * (0.78 - 0.18 * b.y));
  }

  // Bubbles rising, mostly on the kelp side.
  for (int i = 0; i < 16; i++) {
    float f = float(i);
    float rad = 0.006 + 0.016 * hash(f * 7.3 + 3.0);
    float y = fract(hash(f * 9.1) + t * (0.04 + 0.06 * hash(f * 5.7 + 2.0)) * (0.6 + 0.4 * uCurrent)) * 1.25 - 0.1;
    float x = (0.35 + 0.65 * hash(f * 3.1 + 1.0)) * a + sin(t * 1.7 + f * 2.0) * 0.012;
    float d = length(p - vec2(x, y));
    float body = 1.0 - band(rad * 0.85, rad, d);
    float rim = body * band(rad * 0.55, rad * 0.88, d);
    float hl = 1.0 - band(0.0, rad * 0.35, length(p - vec2(x - rad * 0.35, y + rad * 0.35)));
    col = mix(col, col * 1.03 + 0.03, body * 0.5);
    col = mix(col, vec3(1.0), clamp(rim * 0.6 + hl * 0.8, 0.0, 1.0));
  }

  // Drifting particles.
  vec2 g = p * 28.0 + vec2(t * 0.15, -t * 0.08);
  vec2 id = floor(g);
  float n = hash2(id);
  float speck = (1.0 - band(0.0, 0.06, length(fract(g) - vec2(hash2(id + 1.3), hash2(id + 7.1)))))
              * step(0.82, n) * (0.5 + 0.5 * sin(t * 1.5 + n * 20.0));
  col = mix(col, vec3(1.0, 0.97, 0.88), speck * 0.45);

  // Seabed: a warm haze along the bottom edge.
  col = mix(col, vec3(0.72, 0.64, 0.5), (1.0 - band(0.0, 0.18, uv.y)) * 0.35);
  gl_FragColor = vec4(col, 1.0);
}`

/**
 * Starts the shader on `canvas`; returns a cleanup function (or undefined without WebGL, which keeps the CSS
 * fallback). Startup never waits on the GPU: shaders are compiled and linked, then later frames poll for
 * completion (KHR_parallel_shader_compile) before the first draw. Reading the status straight away would block the
 * main thread until the compile finished, which on a cold start can take hundreds of milliseconds.
 */
function startWater(canvas) {
  const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
  if (!gl) return undefined
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const prog = gl.createProgram()
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ]) {
    const sh = gl.createShader(type)
    gl.shaderSource(sh, src)
    gl.compileShader(sh)
    gl.attachShader(prog, sh)
  }
  gl.linkProgram(prog)

  let stopped = false
  let wait = 0
  let stopAnimation
  const proceed = () => {
    if (stopped) return
    if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) {
      wait = requestAnimationFrame(proceed)
      return
    }
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return // compile or link failed: keep the CSS fallback
    stopAnimation = animate(gl, prog, canvas)
  }
  wait = requestAnimationFrame(proceed)
  return () => {
    stopped = true
    cancelAnimationFrame(wait)
    stopAnimation?.()
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
}

/** Draws the water once the program is ready; returns its cleanup. */
function animate(gl, prog, canvas) {
  gl.useProgram(prog)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'a')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const uRes = gl.getUniformLocation(prog, 'uRes')
  const uTime = gl.getUniformLocation(prog, 'uTime')
  const uRipple = gl.getUniformLocation(prog, 'uRipple')
  const uPointer = gl.getUniformLocation(prog, 'uPointer')
  const uCurrent = gl.getUniformLocation(prog, 'uCurrent')
  const css = getComputedStyle(document.documentElement)
  for (const [name, v] of [['uShallow', '--water-shallow'], ['uDeep', '--water-deep']]) {
    const n = parseInt(css.getPropertyValue(v).trim().slice(1), 16)
    gl.uniform3f(gl.getUniformLocation(prog, name), ((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
  }

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const SCALE = 0.5
  let w = 0
  let h = 0
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = Math.max(1, Math.round(canvas.clientWidth * dpr * SCALE))
    h = Math.max(1, Math.round(canvas.clientHeight * dpr * SCALE))
    canvas.width = w
    canvas.height = h
    gl.viewport(0, 0, w, h)
  }
  resize()

  const ripple = { x: 0, y: 0, z: 0 }
  const pointer = { x: 0, y: 0, z: 0 }
  const onPointer = (e) => {
    const rect = canvas.getBoundingClientRect()
    const m = Math.min(rect.width, rect.height)
    ripple.x = ((e.clientX - rect.left - rect.width / 2) / m) * 3
    ripple.y = ((rect.height / 2 - (e.clientY - rect.top)) / m) * 3
    ripple.z = 1
    pointer.x = (e.clientX - rect.left) / rect.height
    pointer.y = 1 - (e.clientY - rect.top) / rect.height
    pointer.z = Math.min(1, pointer.z + 0.25)
  }
  // Scrolling stirs the current; it settles back to calm over a couple of seconds.
  let current = 1
  let lastY = window.scrollY
  const onScroll = () => {
    current = Math.min(2.4, current + Math.abs(window.scrollY - lastY) / 300)
    lastY = window.scrollY
  }

  const start = performance.now() - 20000 * Math.random()
  const draw = (now) => {
    gl.uniform2f(uRes, w, h)
    gl.uniform1f(uTime, (now - start) / 1000)
    gl.uniform3f(uRipple, ripple.x, ripple.y, ripple.z)
    gl.uniform3f(uPointer, pointer.x, pointer.y, pointer.z)
    gl.uniform1f(uCurrent, current)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  if (still) {
    draw(start + 12000)
    canvas.dataset.ready = 'true'
    const onResize = () => {
      resize()
      draw(start + 12000)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }

  let raf = 0
  let last = 0
  let visible = true
  const loop = (now) => {
    raf = requestAnimationFrame(loop)
    if (now - last < 33) return // ~30 fps is plenty for slow water and kelp
    last = now
    ripple.z *= 0.975
    pointer.z *= 0.96
    current = 1 + (current - 1) * 0.96
    draw(now)
  }
  const run = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) run()
    else stop()
  })
  io.observe(canvas)
  const onVisibility = () => (document.hidden ? stop() : run())
  document.addEventListener('visibilitychange', onVisibility)
  const onResize = () => {
    resize()
    draw(performance.now())
  }
  window.addEventListener('resize', onResize)
  canvas.parentElement?.addEventListener('pointermove', onPointer)
  window.addEventListener('scroll', onScroll, { passive: true })
  const onLost = (e) => {
    e.preventDefault()
    stop()
  }
  canvas.addEventListener('webglcontextlost', onLost)
  draw(performance.now())
  canvas.dataset.ready = 'true'
  run()

  return () => {
    stop()
    io.disconnect()
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('resize', onResize)
    canvas.parentElement?.removeEventListener('pointermove', onPointer)
    window.removeEventListener('scroll', onScroll)
    canvas.removeEventListener('webglcontextlost', onLost)
  }
}

export default function WaterCaustics({ className = '' }) {
  const ref = useRef(null)

  // Start only after the page has loaded and the browser is idle: creating a WebGL context can be slow on a cold
  // start (GPU process launch), and must not compete with hydration or the hero image. The CSS gradient shows
  // until then, and the canvas fades in once it has drawn.
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    let cleanup
    let idle = 0
    let cancelled = false
    const run = () => {
      if (!cancelled) cleanup = startWater(canvas)
    }
    const schedule = () => {
      idle = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 2500 }) : window.setTimeout(run, 300)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      window.clearTimeout(idle)
      cleanup?.()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100 ${className}`}
    />
  )
}
