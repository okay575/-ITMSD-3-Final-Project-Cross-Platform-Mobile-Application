// __tests__/fsm.test.ts

import { transition, initialContext, GameContext } from '../utils/fsm'

describe('FSM Transitions', () => {

  test('starts in LOBBY state', () => {
    expect(initialContext.state).toBe('LOBBY')
  })

  test('LOBBY → MATCH when START_MATCH is dispatched', () => {
    const result = transition(initialContext, { type: 'START_MATCH' })
    expect(result.state).toBe('MATCH')
  })

  test('MATCH → ROUND when START_ROUND is dispatched', () => {
    const matchContext: GameContext = { ...initialContext, state: 'MATCH' }
    const result = transition(matchContext, { type: 'START_ROUND' })
    expect(result.state).toBe('ROUND')
  })

  test('ROUND → RESULT when TIME_UP is dispatched', () => {
    const roundContext: GameContext = { ...initialContext, state: 'ROUND' }
    const result = transition(roundContext, { type: 'TIME_UP' })
    expect(result.state).toBe('RESULT')
  })

  test('illegal transition is ignored — cannot go LOBBY → ROUND', () => {
    const result = transition(initialContext, { type: 'START_ROUND' })
    expect(result.state).toBe('LOBBY')
  })

  test('ANSWER is recorded correctly', () => {
    const roundContext: GameContext = { ...initialContext, state: 'ROUND' }
    const result = transition(roundContext, {
      type: 'ANSWER',
      payload: { playerId: 'p1', answerIndex: 2 }
    })
    expect(result.answers['p1']).toBe(2)
  })

  test('player cannot answer twice', () => {
    const roundContext: GameContext = {
      ...initialContext,
      state: 'ROUND',
      answers: { p1: 1 }
    }
    const result = transition(roundContext, {
      type: 'ANSWER',
      payload: { playerId: 'p1', answerIndex: 3 }
    })
    expect(result.answers['p1']).toBe(1)
  })

  test('RESET always returns to initial state', () => {
    const gameOverContext: GameContext = { ...initialContext, state: 'GAME_OVER' }
    const result = transition(gameOverContext, { type: 'RESET' })
    expect(result.state).toBe('LOBBY')
    expect(result.currentRound).toBe(1)
  })

  test('NEXT_ROUND goes to GAME_OVER on last round', () => {
    const lastRoundContext: GameContext = {
      ...initialContext,
      state: 'RESULT',
      currentRound: 5,
      totalRounds: 5,
    }
    const result = transition(lastRoundContext, { type: 'NEXT_ROUND' })
    expect(result.state).toBe('GAME_OVER')
  })

  test('START_ROUND resets answers and timeRemaining', () => {
    const resultContext: GameContext = {
      ...initialContext,
      state: 'RESULT',
      answers: { p1: 1, p2: 3 },
      timeRemaining: 0,
    }
    const result = transition(resultContext, { type: 'START_ROUND' })
    expect(result.answers).toEqual({})
    expect(result.timeRemaining).toBe(15)
  })
})