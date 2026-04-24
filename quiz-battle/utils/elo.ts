// utils/elo.ts

// ─── WHAT IS ELO? ─────────────────────────────────────────────────────────────
// ELO is a rating system originally made for chess.
// The idea: beating a stronger opponent gives you MORE points
// than beating a weaker one. Losing to a weaker opponent costs MORE points.
// Starting rating for everyone is 1000.

// ─── STEP 1: EXPECTED SCORE ───────────────────────────────────────────────────
// Before the match, we calculate the EXPECTED probability of winning.
// Formula: E = 1 / (1 + 10^((opponentRating - yourRating) / 400))
// If both players have equal rating → E = 0.5 (50/50 chance)
// If you're rated higher → E is closer to 1 (you're expected to win)

export function expectedScore(playerRating: number, opponentRating: number): number {
  return 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400))
}

// ─── STEP 2: NEW RATING ───────────────────────────────────────────────────────
// After the match, we update the rating.
// Formula: newRating = oldRating + K * (actualScore - expectedScore)
// K = 32 (how sensitive the rating is to each match result)
// actualScore = 1 if you won, 0 if you lost, 0.5 if draw

export function newRating(
  playerRating: number,
  opponentRating: number,
  actualScore: number   // 1 = win, 0 = loss, 0.5 = draw
): number {
  const K = 32
  const expected = expectedScore(playerRating, opponentRating)

  // Round to nearest whole number — ELO ratings are always integers
  return Math.round(playerRating + K * (actualScore - expected))
}

// ─── STEP 3: CALCULATE POINTS EARNED PER ROUND ───────────────────────────────
// Beyond ELO, each round also gives raw score points.
// Correct answer = base 100 points
// Streak bonus = +20 points for each consecutive correct answer
// Time bonus = +up to 50 points depending on how fast you answered

export function calculatePoints(
  isCorrect: boolean,
  streak: number,
  timeRemaining: number   // out of 15 seconds
): number {
  if (!isCorrect) return 0

  const basePoints = 100
  const streakBonus = streak * 20          // e.g. streak of 3 = +60 points
  const timeBonus = Math.floor((timeRemaining / 15) * 50)  // faster = more points

  return basePoints + streakBonus + timeBonus
}

// ─── STEP 4: UPDATE BOTH PLAYERS AFTER A MATCH ───────────────────────────────
// Takes both players + who won, returns updated ELO for both.
// We always update BOTH players together — one's gain is the other's loss.

export function updateElo(
  player1Elo: number,
  player2Elo: number,
  result: 'player1' | 'player2' | 'draw'
): { player1Elo: number; player2Elo: number } {

  // Convert result into scores
  const p1Score = result === 'player1' ? 1 : result === 'draw' ? 0.5 : 0
  const p2Score = result === 'player2' ? 1 : result === 'draw' ? 0.5 : 0

  return {
    player1Elo: newRating(player1Elo, player2Elo, p1Score),
    player2Elo: newRating(player2Elo, player1Elo, p2Score),
  }
}