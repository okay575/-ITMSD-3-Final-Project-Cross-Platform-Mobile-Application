// utils/fsm.ts

export type GameState =
  | 'LOBBY'
  | 'MATCH'
  | 'ROUND'
  | 'RESULT'
  | 'GAME_OVER'

export interface Player {
  id: string
  name: string
  score: number
  elo: number
  streak: number
}

export interface Question {
  id: string
  text: string
  options: string[]
  correctIndex: number
}

export interface GameContext {
  state: GameState
  players: [Player, Player]
  currentRound: number
  totalRounds: number
  currentQuestion: Question | null
  answers: Record<string, number>
  timeRemaining: number
}

export type GameAction =
  | { type: 'START_MATCH' }
  | { type: 'START_ROUND' }
  | { type: 'ANSWER'; payload: { playerId: string; answerIndex: number } }
  | { type: 'TIME_UP' }
  | { type: 'NEXT_ROUND' }
  | { type: 'END_GAME' }
  | { type: 'RESET' }
  | { type: 'UPDATE_PLAYERS'; payload: { players: [Player, Player] } }

export function transition(context: GameContext, action: GameAction): GameContext {
  switch (action.type) {

    case 'START_MATCH': {
      if (context.state !== 'LOBBY') return context
      return { ...context, state: 'MATCH' }
    }

    case 'START_ROUND': {
      if (context.state !== 'MATCH' && context.state !== 'RESULT') return context
      return { ...context, state: 'ROUND', answers: {}, timeRemaining: 15 }
    }

    case 'ANSWER': {
      if (context.state !== 'ROUND') return context
      const { playerId, answerIndex } = action.payload
      if (context.answers[playerId] !== undefined) return context
      return {
        ...context,
        answers: { ...context.answers, [playerId]: answerIndex }
      }
    }

    case 'TIME_UP': {
      if (context.state !== 'ROUND') return context
      return { ...context, state: 'RESULT', timeRemaining: 0 }
    }

    case 'NEXT_ROUND': {
      if (context.state !== 'RESULT') return context
      const nextRound = context.currentRound + 1
      if (nextRound > context.totalRounds) {
        return { ...context, state: 'GAME_OVER' }
      }
      return { ...context, state: 'MATCH', currentRound: nextRound }
    }

    case 'UPDATE_PLAYERS': {
      return {
        ...context,
        players: action.payload.players
      }
    }

    case 'RESET':
      return initialContext

    default:
      return context
  }
}

export const initialContext: GameContext = {
  state: 'LOBBY',
  players: [
    { id: 'p1', name: 'Player 1', score: 0, elo: 1000, streak: 0 },
    { id: 'p2', name: 'Player 2', score: 0, elo: 1000, streak: 0 },
  ],
  currentRound: 1,
  totalRounds: 5,
  currentQuestion: null,
  answers: {},
  timeRemaining: 15,
}