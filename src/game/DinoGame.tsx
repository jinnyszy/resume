import { useEffect, useRef, useState } from 'react'
import { CANVAS_HEIGHT, CANVAS_WIDTH } from './engine/constants'
import { createGameState, jump } from './engine/entities'
import { createGameLoop } from './engine/loop'
import { drawFrame } from './engine/render'
import type { GameState } from './engine/types'
import './game.css'

export function DinoGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef<GameState>(createGameState())
  const [score, setScore] = useState(0)
  const [status, setStatus] = useState<GameState['status']>('running')

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!ctx) return

    const stop = createGameLoop(stateRef.current, (state) => {
      drawFrame(ctx, state)
      setScore(state.score)
      setStatus(state.status)
    })

    function handleKeyDown(event: KeyboardEvent) {
      if (event.code !== 'Space' && event.code !== 'ArrowUp') return
      event.preventDefault()

      const state = stateRef.current
      if (state.status === 'gameover') {
        stateRef.current = createGameState()
      } else {
        jump(state.player)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      stop()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="dino-game-overlay" role="dialog" aria-label="Hidden game">
      <div className="dino-game-panel">
        <p className="dino-game-hint">You found it. Space to jump.</p>
        <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
        <p className="dino-game-score">Score: {score}</p>
        {status === 'gameover' && (
          <p className="dino-game-over">Game over — press Space to restart</p>
        )}
      </div>
    </div>
  )
}
