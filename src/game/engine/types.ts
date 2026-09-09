export interface Rect {
  x: number
  y: number
  width: number
  height: number
}

export interface Player extends Rect {
  velocityY: number
  isJumping: boolean
}

export interface Obstacle extends Rect {
  passed: boolean
}

export type GameStatus = 'running' | 'gameover'

export interface GameState {
  player: Player
  obstacles: Obstacle[]
  score: number
  speed: number
  status: GameStatus
  msSinceLastSpawn: number
  nextSpawnInMs: number
}
