import { isColliding } from './collision'
import {
  nextSpeed,
  spawnObstacle,
  randomSpawnDelay,
  updateObstacles,
  updatePlayer,
} from './entities'
import type { GameState } from './types'

const MAX_DT_SECONDS = 0.05 // clamp to avoid huge jumps after tab throttling

export function createGameLoop(state: GameState, onFrame: (state: GameState) => void): () => void {
  let lastTimestamp: number | null = null
  let frameId: number

  function tick(timestamp: number) {
    if (lastTimestamp === null) lastTimestamp = timestamp
    const dtSeconds = Math.min(MAX_DT_SECONDS, (timestamp - lastTimestamp) / 1000)
    lastTimestamp = timestamp

    if (state.status === 'running') {
      updatePlayer(state.player, dtSeconds)
      updateObstacles(state.obstacles, state.speed, dtSeconds)
      state.speed = nextSpeed(state.speed, dtSeconds)

      state.msSinceLastSpawn += dtSeconds * 1000
      if (state.msSinceLastSpawn >= state.nextSpawnInMs) {
        state.obstacles.push(spawnObstacle())
        state.msSinceLastSpawn = 0
        state.nextSpawnInMs = randomSpawnDelay()
      }

      for (const obstacle of state.obstacles) {
        if (!obstacle.passed && obstacle.x + obstacle.width < state.player.x) {
          obstacle.passed = true
          state.score += 1
        }
        if (isColliding(state.player, obstacle)) {
          state.status = 'gameover'
          break
        }
      }
    }

    onFrame(state)
    frameId = requestAnimationFrame(tick)
  }

  frameId = requestAnimationFrame(tick)

  return function stop() {
    cancelAnimationFrame(frameId)
  }
}
