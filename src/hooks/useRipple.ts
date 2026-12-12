import { type Ref, useCallback, useRef } from 'react'

export function useRipple(externalRef?: Ref<HTMLElement>) {
  const internalRef = useRef<HTMLElement>(null)

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      internalRef.current = node

      if (typeof externalRef === 'function') {
        externalRef(node)
      } else if (externalRef) {
        externalRef.current = node
      }
    },
    [externalRef]
  )

  const createRipple = useCallback((position?: { x: number; y: number }) => {
    const target = internalRef.current
    if (!target) return

    const computed = window.getComputedStyle(target)

    if (computed.position === 'static') {
      target.style.position = 'relative'
    }

    target.style.overflow = 'hidden'

    const rect = target.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)

    const x = position ? position.x - rect.left - size / 2 : (rect.width - size) / 2
    const y = position ? position.y - rect.top - size / 2 : (rect.height - size) / 2

    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${x}px`
    ripple.style.top = `${y}px`

    target.appendChild(ripple)

    ripple.addEventListener('animationend', () => ripple.remove(), {
      once: true
    })
  }, [])

  return { ref: setRefs, createRipple }
}
