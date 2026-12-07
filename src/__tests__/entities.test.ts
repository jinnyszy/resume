import { describe, expect, it } from 'vitest'
import { createGameState, resetGameState, spawnObstacle } from '../game/engine/entities'

describe('resetGameState', () => {
  it('resets in place so a loop holding the original reference sees the reset', () => {
    const state = createGameState()
    const loopReference = state

    state.status = 'gameover'
    state.score = 12
    state.obstacles.push(spawnObstacle())

    resetGameState(state)

    expect(loopReference.status).toBe('running')
    expect(loopReference.score).toBe(0)
    expect(loopReference.obstacles).toHaveLength(0)
  })

  it('restores the player to the ground, not mid-jump', () => {
    const state = createGameState()
    state.player.isJumping = true
    state.player.velocityY = -700

    resetGameState(state)

    expect(state.player.isJumping).toBe(false)
    expect(state.player.velocityY).toBe(0)
  })
})
