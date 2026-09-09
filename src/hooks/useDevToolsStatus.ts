import { useEffect, useState } from 'react'

const SIZE_THRESHOLD_PX = 160
const POLL_INTERVAL_MS = 750
const CONSECUTIVE_CHECKS_REQUIRED = 2

/**
 * Heuristic DevTools-open detector based on the gap between outer and inner
 * window dimensions, which grows when DevTools docks to a side of the window.
 *
 * Known gaps (acceptable for a non-critical easter egg, not a security gate):
 * - Doesn't detect undocked/separate-window DevTools (no size change).
 * - No DevTools on mobile at all, so this never fires there — expected.
 * - A very narrow manually-resized window can rarely false-trigger.
 */
export function useDevToolsStatus(): boolean {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    let consecutiveHits = 0

    function check() {
      const widthDelta = window.outerWidth - window.innerWidth
      const heightDelta = window.outerHeight - window.innerHeight
      const likelyOpen = widthDelta > SIZE_THRESHOLD_PX || heightDelta > SIZE_THRESHOLD_PX

      consecutiveHits = likelyOpen ? consecutiveHits + 1 : 0
      setIsOpen(consecutiveHits >= CONSECUTIVE_CHECKS_REQUIRED)
    }

    const intervalId = setInterval(check, POLL_INTERVAL_MS)
    window.addEventListener('resize', check)
    check()

    return () => {
      clearInterval(intervalId)
      window.removeEventListener('resize', check)
    }
  }, [])

  return isOpen
}
