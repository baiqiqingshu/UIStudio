import { ref, shallowRef, watch, type ComputedRef } from 'vue'
import type { FishboneView } from './types'

type Point = Pick<FishboneView, 'x' | 'y'>
const center = { x: 0, y: 0 }

export function useFishboneView(
  enabled: ComputedRef<boolean>,
  onChange: (view: FishboneView) => void
) {
  const viewport = ref<HTMLElement | null>(null)
  const view = shallowRef<FishboneView>({ ...center, scale: 1 })
  const dragging = ref(false)

  function setView(next: FishboneView) {
    const { x, y, scale } = view.value
    if (next.x === x && next.y === y && next.scale === scale) return
    view.value = next
    onChange({ ...next })
  }

  function transform(from: Point, to: Point, requested: number) {
    const scale = Math.min(4, Math.max(0.5, requested))
    const ratio = scale / view.value.scale
    setView({
      x: to.x - (from.x - view.value.x) * ratio,
      y: to.y - (from.y - view.value.y) * ratio,
      scale
    })
  }

  function zoomTo(scale: number) {
    if (enabled.value && Number.isFinite(scale)) transform(center, center, scale)
  }

  function resetView() {
    setView({ ...center, scale: 1 })
  }

  function listen(el: HTMLElement) {
    const pointers = new Map<number, Point>()

    function point(event: MouseEvent): Point {
      const rect = el.getBoundingClientRect()
      return {
        x: event.clientX - rect.left - rect.width / 2,
        y: event.clientY - rect.top - rect.height / 2
      }
    }

    function gesture() {
      const [a, b] = pointers.values()
      if (!b) return { ...a, distance: 0 }
      return {
        x: (a.x + b.x) / 2,
        y: (a.y + b.y) / 2,
        distance: Math.hypot(a.x - b.x, a.y - b.y)
      }
    }

    function start(event: PointerEvent) {
      if (event.button !== 0 || pointers.size >= 2) return
      event.preventDefault()
      pointers.set(event.pointerId, point(event))
      dragging.value = true
      try {
        el.setPointerCapture(event.pointerId)
      } catch {
        // Without capture, moves inside the viewport can still be handled.
      }
    }

    function release(id: number) {
      if (!pointers.delete(id)) return
      dragging.value = pointers.size > 0
      if (el.hasPointerCapture?.(id)) el.releasePointerCapture(id)
    }

    function end(event: PointerEvent) {
      release(event.pointerId)
    }

    function leave(event: PointerEvent) {
      if (!el.hasPointerCapture?.(event.pointerId)) end(event)
    }

    function move(event: PointerEvent) {
      if (!pointers.has(event.pointerId)) return
      if (event.pointerType === 'mouse' && !(event.buttons & 1)) return end(event)

      // Sample the same fingers before and after each move, even when the count changes.
      const before = gesture()
      pointers.set(event.pointerId, point(event))
      const after = gesture()
      const ratio = before.distance ? after.distance / before.distance : 1
      transform(before, after, view.value.scale * ratio)
    }

    function wheel(event: WheelEvent) {
      if (!event.deltaX && !event.deltaY) return
      event.preventDefault()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1
      if (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        setView({
          ...view.value,
          x: view.value.x - (event.deltaX || event.deltaY) * unit,
          y: view.value.y - (event.shiftKey ? 0 : event.deltaY * unit)
        })
      } else {
        const anchor = point(event)
        transform(anchor, anchor, view.value.scale * 1.15 ** ((-event.deltaY * unit) / 100))
      }
    }

    const controller = new AbortController()
    const options = { signal: controller.signal }
    el.addEventListener('pointerdown', start, options)
    el.addEventListener('pointermove', move, options)
    el.addEventListener('pointerup', end, options)
    el.addEventListener('pointercancel', end, options)
    el.addEventListener('pointerleave', leave, options)
    el.addEventListener('lostpointercapture', end, options)
    el.addEventListener('wheel', wheel, { ...options, passive: false })
    el.addEventListener('dblclick', resetView, options)
    return () => {
      controller.abort()
      for (const id of pointers.keys()) release(id)
    }
  }

  watch([viewport, enabled], ([el, active], _, onCleanup) => {
    if (!active) resetView()
    if (el && active) onCleanup(listen(el))
  })

  return { viewport, view, dragging, zoomTo, resetView }
}
