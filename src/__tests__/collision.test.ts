import { describe, expect, it } from 'vitest'
import { isColliding } from '../game/engine/collision'
import type { Rect } from '../game/engine/types'

describe('isColliding', () => {
  it('detects overlapping rects', () => {
    const a: Rect = { x: 0, y: 0, width: 10, height: 10 }
    const b: Rect = { x: 5, y: 5, width: 10, height: 10 }
    expect(isColliding(a, b)).toBe(true)
  })

  it('detects rects that fully contain one another', () => {
    const outer: Rect = { x: 0, y: 0, width: 20, height: 20 }
    const inner: Rect = { x: 5, y: 5, width: 5, height: 5 }
    expect(isColliding(outer, inner)).toBe(true)
  })

  it('treats adjacent (touching-edge) rects as not colliding', () => {
    const a: Rect = { x: 0, y: 0, width: 10, height: 10 }
    const b: Rect = { x: 10, y: 0, width: 10, height: 10 }
    expect(isColliding(a, b)).toBe(false)
  })

  it('detects disjoint rects as not colliding', () => {
    const a: Rect = { x: 0, y: 0, width: 10, height: 10 }
    const b: Rect = { x: 100, y: 100, width: 10, height: 10 }
    expect(isColliding(a, b)).toBe(false)
  })
})
