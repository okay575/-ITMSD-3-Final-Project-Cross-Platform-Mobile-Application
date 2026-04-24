// __tests__/elo.test.ts

import { expectedScore, newRating, calculatePoints, updateElo } from '../utils/elo'

describe('ELO Algorithm', () => {

  // ─── TEST 1 ───────────────────────────────────────────────────────────────
  test('equal players have 0.5 expected score', () => {
    const result = expectedScore(1000, 1000)
    expect(result).toBeCloseTo(0.5)
  })

  // ─── TEST 2 ───────────────────────────────────────────────────────────────
  test('higher rated player has higher expected score', () => {
    const result = expectedScore(1200, 1000)
    expect(result).toBeGreaterThan(0.5)
  })

  // ─── TEST 3 ───────────────────────────────────────────────────────────────
  test('equal players — winner gains ~16 points', () => {
    const result = newRating(1000, 1000, 1)  // win
    expect(result).toBe(1016)
  })

  // ─── TEST 4 ───────────────────────────────────────────────────────────────
  test('equal players — loser loses ~16 points', () => {
    const result = newRating(1000, 1000, 0)  // loss
    expect(result).toBe(984)
  })

  // ─── TEST 5 ───────────────────────────────────────────────────────────────
  test('beating a stronger opponent gives more than 16 points', () => {
    const result = newRating(1000, 1200, 1)  // upset win
    expect(result).toBeGreaterThan(1016)
  })

  // ─── TEST 6 ───────────────────────────────────────────────────────────────
  test('calculatePoints returns 0 for wrong answer', () => {
    const result = calculatePoints(false, 0, 10)
    expect(result).toBe(0)
  })

  // ─── TEST 7 ───────────────────────────────────────────────────────────────
  test('calculatePoints gives streak bonus', () => {
    const noStreak = calculatePoints(true, 0, 15)
    const withStreak = calculatePoints(true, 3, 15)
    expect(withStreak).toBeGreaterThan(noStreak)
  })

  // ─── TEST 8 ───────────────────────────────────────────────────────────────
  test('updateElo updates both players correctly', () => {
    const result = updateElo(1000, 1000, 'player1')
    expect(result.player1Elo).toBeGreaterThan(1000)  // winner gains
    expect(result.player2Elo).toBeLessThan(1000)     // loser loses
  })
})