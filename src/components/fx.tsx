import { useCallback, useEffect, useRef, type ReactNode } from 'react'

/** A label that rolls over to a second copy of itself on hover. */
export const Roll = ({ children }: { children: ReactNode }) => (
  <span className="roll">
    <span>{children}</span>
  </span>
)

/** One listener for the whole site: buttons lean to the mouse, light follows it, a press sends out a ring. */
export function usePointerFx() {
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let last: HTMLElement | null = null
    const find = (t: EventTarget | null) => (t instanceof Element ? t.closest<HTMLElement>('.btn, .card, .key, .tilt') : null)
    const rest = (el: HTMLElement) => ['--dx', '--dy', '--rx', '--ry'].forEach((v) => el.style.removeProperty(v))
    const aim = (el: HTMLElement, e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      el.style.setProperty('--x', `${x}px`)
      el.style.setProperty('--y', `${y}px`)
      return { px: x / r.width - 0.5, py: y / r.height - 0.5, r }
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = find(e.target)
      if (last && last !== el) rest(last)
      last = el
      if (!el) return
      const { px, py, r } = aim(el, e)
      if (still.matches) return
      if (el.matches('.btn')) {
        el.style.setProperty('--dx', `${px * Math.min(r.width, 220) * 0.1}px`)
        el.style.setProperty('--dy', `${py * r.height * 0.22}px`)
      } else if (el.matches('.tilt')) {
        el.style.setProperty('--rx', `${py * -9}deg`)
        el.style.setProperty('--ry', `${px * 11}deg`)
      }
    }
    const down = (e: PointerEvent) => {
      const el = find(e.target)
      if (!el?.matches('.btn, .key')) return
      aim(el, e)
      if (!still.matches) el.animate([{ boxShadow: '0 0 0 0 rgb(217 255 67 / 0.7)' }, { boxShadow: '0 0 0 18px rgb(217 255 67 / 0)' }], { duration: 550, easing: 'ease-out' })
    }
    addEventListener('pointermove', move, { passive: true })
    addEventListener('pointerdown', down, { passive: true })
    return () => {
      removeEventListener('pointermove', move)
      removeEventListener('pointerdown', down)
    }
  }, [])
}

/** A thumb that slides to whichever choice is on: the box's ::before reads these four variables. */
export function useThumb() {
  const stop = useRef<() => void>(undefined)
  return useCallback((box: HTMLElement | null) => {
    stop.current?.()
    if (!box) return
    const place = () => {
      const on = box.querySelector<HTMLElement>('[aria-current="page"], [aria-pressed="true"]')
      box.style.setProperty('--to', on ? '1' : '0')
      if (!on || !on.offsetWidth) return
      const a = box.getBoundingClientRect()
      const b = on.getBoundingClientRect()
      box.style.setProperty('--tx', `${b.left - a.left - box.clientLeft}px`)
      box.style.setProperty('--ty', `${b.top - a.top - box.clientTop}px`)
      box.style.setProperty('--tw', `${b.width}px`)
      box.style.setProperty('--th', `${b.height}px`)
    }
    const changes = new MutationObserver(place)
    changes.observe(box, { subtree: true, childList: true, characterData: true, attributeFilter: ['aria-current', 'aria-pressed'] })
    const sizes = new ResizeObserver(place)
    sizes.observe(box)
    box.querySelectorAll('a, button').forEach((c) => sizes.observe(c))
    place()
    stop.current = () => {
      changes.disconnect()
      sizes.disconnect()
    }
  }, [])
}
