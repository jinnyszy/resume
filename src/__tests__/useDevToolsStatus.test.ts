import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDevToolsStatus } from '../hooks/useDevToolsStatus'

function setWindowSize(outerWidth: number, innerWidth: number) {
  Object.defineProperty(window, 'outerWidth', { configurable: true, value: outerWidth })
  Object.defineProperty(window, 'innerWidth', { configurable: true, value: innerWidth })
}

describe('useDevToolsStatus', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    setWindowSize(1000, 1000)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('stays false when the window size gap is small', () => {
    const { result } = renderHook(() => useDevToolsStatus())
    expect(result.current).toBe(false)

    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(result.current).toBe(false)
  })

  it('flips true once the size gap holds across consecutive checks', () => {
    const { result } = renderHook(() => useDevToolsStatus())

    act(() => {
      setWindowSize(1000, 700) // 300px gap, over the 160px threshold
      window.dispatchEvent(new Event('resize'))
    })
    expect(result.current).toBe(false) // only one hit so far

    act(() => {
      vi.advanceTimersByTime(1000) // interval poll picks up a second consecutive hit
    })
    expect(result.current).toBe(true)
  })
})
