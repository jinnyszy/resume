import {
  GRAVITY,
  GROUND_Y,
  JUMP_VELOCITY,
  MAX_SPEED,
  OBSTACLE_HEIGHT,
  OBSTACLE_WIDTH,
  PLAYER_HEIGHT,
  PLAYER_WIDTH,
  PLAYER_X,
  SPAWN_MAX_MS,
  SPAWN_MIN_MS,
  SPEED_RAMP_PER_SEC,
  CANVAS_WIDTH,
  INITIAL_SPEED,
} from './constants'
import type { GameState, Obstacle, Player } from './types'

export function createPlayer(): Player {
  return {
    x: PLAYER_X,
    y: GROUND_Y - PLAYER_HEIGHT,
    width: PLAYER_WIDTH,
    height: PLAYER_HEIGHT,
    velocityY: 0,
    isJumping: false,
  }
}

export function createGameState(): GameState {
  return {
    player: createPlayer(),
    obstacles: [],
    score: 0,
    speed: INITIAL_SPEED,
    status: 'running',
    msSinceLastSpawn: 0,
    nextSpawnInMs: randomSpawnDelay(),
  }
}

export function resetGameState(state: GameState): void {
  Object.assign(state, createGameState())
}

export function randomSpawnDelay(): number {
  return SPAWN_MIN_MS + Math.random() * (SPAWN_MAX_MS - SPAWN_MIN_MS)
}

export function jump(player: Player): void {
  if (!player.isJumping) {
    player.velocityY = JUMP_VELOCITY
    player.isJumping = true
  }
}

export function updatePlayer(player: Player, dtSeconds: number): void {
  player.velocityY += GRAVITY * dtSeconds
  player.y += player.velocityY * dtSeconds

  const groundLevel = GROUND_Y - player.height
  if (player.y >= groundLevel) {
    player.y = groundLevel
    player.velocityY = 0
    player.isJumping = false
  }
}

export function spawnObstacle(): Obstacle {
  return {
    x: CANVAS_WIDTH,
    y: GROUND_Y - OBSTACLE_HEIGHT,
    width: OBSTACLE_WIDTH,
    height: OBSTACLE_HEIGHT,
    passed: false,
  }
}

export function updateObstacles(obstacles: Obstacle[], speed: number, dtSeconds: number): void {
  for (const obstacle of obstacles) {
    obstacle.x -= speed * dtSeconds
  }
  while (obstacles.length > 0 && obstacles[0].x + obstacles[0].width < 0) {
    obstacles.shift()
  }
}

export function nextSpeed(speed: number, dtSeconds: number): number {
  return Math.min(MAX_SPEED, speed + SPEED_RAMP_PER_SEC * dtSeconds)
}
