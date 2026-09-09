import { CANVAS_HEIGHT, CANVAS_WIDTH, GROUND_Y } from './constants'
import type { GameState } from './types'

export function drawFrame(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

  ctx.strokeStyle = '#888'
  ctx.beginPath()
  ctx.moveTo(0, GROUND_Y)
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y)
  ctx.stroke()

  ctx.fillStyle = state.status === 'gameover' ? '#c33' : '#222'
  const { player } = state
  ctx.fillRect(player.x, player.y, player.width, player.height)

  ctx.fillStyle = '#2563eb'
  for (const obstacle of state.obstacles) {
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
  }
}
