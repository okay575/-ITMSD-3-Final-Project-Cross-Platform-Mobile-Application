// components/ScoreBoard.tsx

import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { Player } from '../utils/fsm'

interface ScoreBoardProps {
  players: [Player, Player]
  currentRound: number
  totalRounds: number
}

export function ScoreBoard({ players, currentRound, totalRounds }: ScoreBoardProps) {
  const [p1, p2] = players
  const p1Leading = p1.score > p2.score
  const p2Leading = p2.score > p1.score

  return (
    <View style={styles.container}>
      {/* Player 1 */}
      <View style={[styles.playerSide, p1Leading && styles.leadingSide]}>
        <Text style={styles.playerName} numberOfLines={1}>{p1.name.toUpperCase()}</Text>
        <Text style={[styles.score, p1Leading && styles.leadingScore]}>{p1.score}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.elo}>⚡{p1.elo}</Text>
          {p1.streak > 1 && <Text style={styles.streak}>🔥{p1.streak}</Text>}
        </View>
      </View>

      {/* Round indicator */}
      <View style={styles.center}>
        <Text style={styles.roundLabel}>ROUND</Text>
        <Text style={styles.roundNum}>{currentRound}</Text>
        <Text style={styles.roundTotal}>OF {totalRounds}</Text>
        <View style={styles.roundDots}>
          {Array.from({ length: totalRounds }).map((_, i) => (
            <View key={i} style={[
              styles.dot,
              i < currentRound - 1 && styles.dotDone,
              i === currentRound - 1 && styles.dotActive,
            ]} />
          ))}
        </View>
      </View>

      {/* Player 2 */}
      <View style={[styles.playerSide, styles.playerSideRight, p2Leading && styles.leadingSide]}>
        <Text style={[styles.playerName, styles.playerNameRight]} numberOfLines={1}>
          {p2.name.toUpperCase()}
        </Text>
        <Text style={[styles.score, styles.scoreRight, p2Leading && styles.leadingScore]}>
          {p2.score}
        </Text>
        <View style={[styles.metaRow, styles.metaRowRight]}>
          {p2.streak > 1 && <Text style={styles.streak}>🔥{p2.streak}</Text>}
          <Text style={styles.elo}>⚡{p2.elo}</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#040d2a',
    borderBottomWidth: 1,
    borderBottomColor: '#0a2a6e',
  },
  playerSide: {
    flex: 1,
    opacity: 0.6,
  },
  playerSideRight: {
    alignItems: 'flex-end',
  },
  leadingSide: {
    opacity: 1,
  },
  playerName: {
    color: '#1a4a8a',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
  playerNameRight: {
    textAlign: 'right',
  },
  score: {
    color: '#1a4a8a',
    fontSize: 32,
    fontWeight: '900',
    lineHeight: 36,
  },
  scoreRight: {
    textAlign: 'right',
  },
  leadingScore: {
    color: '#00aaff',
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 2,
  },
  metaRowRight: {
    justifyContent: 'flex-end',
  },
  elo: {
    color: '#1a4a8a',
    fontSize: 10,
    fontWeight: '600',
  },
  streak: {
    color: '#ff6b35',
    fontSize: 10,
    fontWeight: '700',
  },
  center: {
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  roundLabel: {
    color: '#1a4a8a',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 3,
  },
  roundNum: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '900',
    lineHeight: 32,
  },
  roundTotal: {
    color: '#1a4a8a',
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1,
  },
  roundDots: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#0a2a6e',
  },
  dotDone: {
    backgroundColor: '#005588',
  },
  dotActive: {
    backgroundColor: '#00aaff',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
  },
})