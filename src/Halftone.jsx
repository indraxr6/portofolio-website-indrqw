import { useEffect, useRef } from 'react'

// Animated halftone dot field. Square dots on a grid; each dot's size comes from
// slowly drifting value noise, faded toward the page so content stays readable.
// Dots use the page's --ink color, so the field follows light/dark theme.

const SPACING = 6 // px between dot centers (CSS pixels)
const FPS = 30

// --- tiny 2D value noise -------------------------------------------------------
const PERM = new Uint8Array(512)
{
  const p = Array.from({ length: 256 }, (_, i) => i)
  let seed = 7
  for (let i = 255; i > 0; i--) {
    seed = (seed * 16807) % 2147483647
    const j = seed % (i + 1)
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255]
}
const smooth = (t) => t * t * (3 - 2 * t)
function noise(x, y) {
  const xi = Math.floor(x)
  const yi = Math.floor(y)
  const xf = x - xi
  const yf = y - yi
  const h = (a, b) => PERM[(PERM[a & 255] + b) & 511] / 255
  const a = h(xi, yi)
  const b = h(xi + 1, yi)
  const c = h(xi, yi + 1)
  const d = h(xi + 1, yi + 1)
  const u = smooth(xf)
  const v = smooth(yf)
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
}
// -------------------------------------------------------------------------------

export default function Halftone({ edge = 'top', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let last = 0
    let visible = true
    let t = Math.random() * 100

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = getComputedStyle(canvas).getPropertyValue('--ink').trim() || '#000'
      const cols = Math.ceil(w / SPACING)
      const rows = Math.ceil(h / SPACING)
      const cx = w / 2
      // Half-width of the text column (42rem measure + gutters ≈ 380px), in px
      const colHalf = Math.min(w / 2, 380)
      for (let j = 0; j < rows; j++) {
        // 1 at the page edge, easing to 0 toward the content
        const along = edge === 'top' ? j / rows : 1 - j / rows
        const fade = Math.pow(1 - along, 1.15)
        if (fade < 0.02) continue
        for (let i = 0; i < cols; i++) {
          // two octaves drifting in different directions
          const n =
            noise(i * 0.045 + t * 0.6, j * 0.06 - t * 0.25) * 0.65 +
            noise(i * 0.12 - t * 0.4, j * 0.12 + t * 0.5) * 0.35
          // Thin the dots out behind the text column so content stays readable
          const d = Math.abs(i * SPACING - cx)
          const k = Math.min(1, Math.max(0, (d - colHalf * 0.75) / (colHalf * 0.5)))
          const side = 0.2 + 0.8 * smooth(k)
          const v = Math.min(1, (0.25 + (n - 0.3) * 1.8) * fade * side)
          if (v <= 0.06) continue
          // fine 1px dots everywhere, growing into larger squares where noise peaks
          const s = Math.max(1, v * v * SPACING * 0.85)
          ctx.globalAlpha = 0.22 + v * 0.5
          ctx.fillRect(i * SPACING + (SPACING - s) / 2, j * SPACING + (SPACING - s) / 2, s, s)
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / FPS) return
      t += ((now - last) / 1000) * 0.45
      last = now
      draw()
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduce.matches || !visible || document.hidden) return draw()
      last = performance.now()
      raf = requestAnimationFrame(loop)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      start()
    })
    io.observe(canvas)

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    // Redraw when the theme changes (color comes from --ink)
    const mo = new MutationObserver(draw)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    const scheme = window.matchMedia('(prefers-color-scheme: dark)')
    scheme.addEventListener('change', draw)

    document.addEventListener('visibilitychange', start)
    reduce.addEventListener('change', start)

    resize()
    start()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      mo.disconnect()
      scheme.removeEventListener('change', draw)
      document.removeEventListener('visibilitychange', start)
      reduce.removeEventListener('change', start)
    }
  }, [edge])

  return <canvas ref={ref} className={`halftone halftone-${edge} ${className}`} aria-hidden="true" />
}
