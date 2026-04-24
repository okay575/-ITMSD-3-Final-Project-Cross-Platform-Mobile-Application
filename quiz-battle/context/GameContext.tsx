// context/GameContext.tsx

import React, { createContext, useContext, useReducer } from 'react'
import { GameContext as GameState, GameAction, initialContext, transition } from '../utils/fsm'

interface GameContextType {
  game: GameState
  dispatch: React.Dispatch<GameAction>
  startMatch: () => void
  resetGame: () => void
}

const GameContext = createContext<GameContextType | null>(null)

function gameReducer(state: GameState, action: GameAction): GameState {
  return transition(state, action)
}

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [game, dispatch] = useReducer(gameReducer, initialContext)

  function startMatch() {
    dispatch({ type: 'START_MATCH' })
  }

  function resetGame() {
    dispatch({ type: 'RESET' })
  }

  return (
    <GameContext.Provider value={{
      game,
      dispatch,
      startMatch,
      resetGame,
    }}>
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used inside a GameProvider')
  }
  return context
}