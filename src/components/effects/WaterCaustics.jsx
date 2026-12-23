import { useEffect, useRef } from 'react'

// Sunlight-through-water light pattern for the home hero. Our own WebGL fragment shader (no library, ~2 KB):
// a domain-warped sine field whose zero crossings form the bright "caustic" web, drifting slowly, with a soft
// ripple where the pointer moves. Decorative only (aria-hidden).
// Cost controls: renders at half resolution, ~30 fps, pauses when off screen or the tab is hidden.
// Fallbacks: no WebGL or no JavaScript → the CSS gradient on the wrapper; reduced motion → one still frame.

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uRipple; // xy = position in shader space, z = strength 0..1
uniform vec3 uShallow; // --water-shallow (index.css)
uniform vec3 uDeep;    // --water-deep
float web(vec2 q, float t) {
  float c = 0.0;
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    q += vec2(sin(q.y * 1.6 + t * (0.55 + 0.12 * f) + f), cos(q.x * 1.4 - t * (0.47 + 0.1 * f) - f)) * 0.46;
    c += 1.0 / (1.0 + 85.0 * abs(sin(q.x) * sin(q.y)));
  }
  return c * 0.25;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y) * 3.0;
  vec2 d = p - uRipple.xy;
  float r = length(d);
  p += d / (r + 0.001) * sin(r * 9.0 - uTime * 3.5) * 0.09 * uRipple.z * exp(-r * 1.1);
  float t = uTime * 0.42;
  float k = smoothstep(0.12, 0.62, web(p, t) * 0.8 + web(p * 1.3 + 2.7, t * 1.15) * 0.55);
  float glow = smoothstep(0.05, 0.5, web(p * 0.7 - 1.3, t * 0.8)); // broad soft light under the sharp web
  vec3 shallow = uShallow;                     // pale water over sand
  vec3 deep = uDeep;                           // deeper water toward the lower right
  vec3 light = vec3(1.0, 1.0, 0.985);         // caustic highlight
  vec3 base = mix(shallow, deep, clamp((1.0 - uv.y) * 0.55 + uv.x * 0.45 - 0.2, 0.0, 1.0));
  base = mix(base * 0.94, base, glow);          // gentle troughs between the light bands
  gl_FragColor = vec4(mix(base, light, min(1.0, k * 1.05 + glow * 0.12)), 1.0);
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
  const onPointer = (e) => {
    const rect = canvas.getBoundingClientRect()
    const m = Math.min(rect.width, rect.height)
    ripple.x = ((e.clientX - rect.left - rect.width / 2) / m) * 3
    ripple.y = ((rect.height / 2 - (e.clientY - rect.top)) / m) * 3
    ripple.z = 1
  }

  const start = performance.now() - 20000 * Math.random()
  const draw = (now) => {
    gl.uniform2f(uRes, w, h)
    gl.uniform1f(uTime, (now - start) / 1000)
    gl.uniform3f(uRipple, ripple.x, ripple.y, ripple.z)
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
    if (now - last < 33) return // ~30 fps is plenty for slow water
    last = now
    ripple.z *= 0.975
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
