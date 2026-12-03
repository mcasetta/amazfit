import { event } from '@zos/ui'

const MAX_TAP_TRAVEL = 15
const MAX_TAP_MS = 600

// CLICK_UP also fires at the end of a drag, and on the watchface a drag opens
// the system menus: accept only quick presses where the finger stayed still.
export function addTap(target, onTap) {
  let press = null

  target.addEventListener(event.CLICK_DOWN, (info) => {
    press = { x: info.x, y: info.y, at: Date.now() }
  })
  target.addEventListener(event.CLICK_UP, (info) => {
    if (!press) return
    const { x, y, at } = press
    press = null
    const still =
      Math.abs(info.x - x) <= MAX_TAP_TRAVEL && Math.abs(info.y - y) <= MAX_TAP_TRAVEL
    if (still && Date.now() - at <= MAX_TAP_MS) onTap()
  })
}
