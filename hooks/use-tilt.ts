import { useEffect, useRef } from "react"

/**
 * Sets --tilt-x and --tilt-y (-1 to 1) on the element as the mouse moves over it, for CSS to turn into a 3D tilt.
 * Does nothing on touch screens or when the visitor prefers reduced motion.
 */
export function useTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return

    let frame = 0
    const set = (x: number, y: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--tilt-x", x.toFixed(3))
        element.style.setProperty("--tilt-y", y.toFixed(3))
      })
    }
    const onMove = (e: PointerEvent) => {
      const box = element.getBoundingClientRect()
      set(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1)
    }
    const onLeave = () => set(0, 0)

    element.addEventListener("pointermove", onMove)
    element.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener("pointermove", onMove)
      element.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return ref
}
