import { useEffect, useState } from 'react'

const SIZE_THRESHOLD_PX = 160
const POLL_INTERVAL_MS = 750
const CONSECUTIVE_CHECKS_REQUIRED = 2

export function useDevToolsStatus(): boolean {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    let consecutiveHits = 0

    let baselineWidth = Number.POSITIVE_INFINITY
    let baselineHeight = Number.POSITIVE_INFINITY

    function check() {
      const widthDelta = window.outerWidth - window.innerWidth
      const heightDelta = window.outerHeight - window.innerHeight

      baselineWidth = Math.min(baselineWidth, widthDelta)
      baselineHeight = Math.min(baselineHeight, heightDelta)

      const likelyOpen =
        widthDelta - baselineWidth > SIZE_THRESHOLD_PX ||
        heightDelta - baselineHeight > SIZE_THRESHOLD_PX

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
