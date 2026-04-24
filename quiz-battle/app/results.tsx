// app/results.tsx

import React, { useEffect, useRef } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, Animated
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useGame } from '../context/GameContext'

export default function ResultsScreen() {
  const router = useRouter()
  const { game, resetGame } = useGame()

  const [p1, p2] = game.players
  const p1Wins = p1.score > p2.score
  const isDraw = p1.score === p2.score
  const winner = isDraw ? null : p1Wins ? p1 : p2
  const loser = isDraw ? null : p1Wins ? p2 : p1

  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(50)).current
  const scaleAnim = useRef(new Animated.Value(0.5)).current

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 8, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 6, useNativeDriver: true }),
    ]).start()
  }, [])

  function handlePlayAgain() {
    resetGame()
    router.replace('/')
  }

  const scoreDiff = Math.abs(p1.score - p2.score)

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Winner Banner */}
        <Animated.View style={[styles.winnerSection, {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }]
        }]}>
          {isDraw ? (
            <>
              <Text style={styles.crown}>🤝</Text>
              <Text style={styles.winnerLabel}>IT'S A DRAW</Text>
              <Text style={styles.winnerName}>EQUAL WARRIORS</Text>
            </>
          ) : (
            <>
              <Text style={styles.crown}>👑</Text>
              <Text style={styles.winnerLabel}>VICTORY</Text>
              <Text style={styles.winnerName}>{winner?.name.toUpperCase()}</Text>
              <Text style={styles.winnerSub}>defeated {loser?.name} by {scoreDiff} pts</Text>
            </>
          )}
          <View style={styles.glowLine} />
        </Animated.View>

        {/* Score Cards */}
        <Animated.View style={[styles.cardsContainer, {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }]}>
          {[p1, p2].map((player, i) => {
            const isWinner = winner?.id === player.id
            const eloChange = player.elo - 1000
            return (
              <View key={player.id} style={[styles.playerCard, isWinner && styles.winnerCard]}>
                {isWinner && <View style={styles.winnerBadge}><Text style={styles.winnerBadgeText}>WINNER</Text></View>}

                <Text style={[styles.cardName, isWinner && styles.cardNameWinner]}>
                  {player.name.toUpperCase()}
                </Text>

                <View style={styles.cardDivider} />

                <View style={styles.statGrid}>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{player.score}</Text>
                    <Text style={styles.statKey}>SCORE</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, { color: eloChange >= 0 ? '#00ff88' : '#ff4444' }]}>
                      {eloChange >= 0 ? '+' : ''}{eloChange}
                    </Text>
                    <Text style={styles.statKey}>ELO Δ</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{player.elo}</Text>
                    <Text style={styles.statKey}>RATING</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>{player.streak}🔥</Text>
                    <Text style={styles.statKey}>STREAK</Text>
                  </View>
                </View>
              </View>
            )
          })}
        </Animated.View>

        {/* ELO explanation */}
        <Animated.View style={[styles.eloBox, { opacity: fadeAnim }]}>
          <Text style={styles.eloTitle}>📊 ELO RATING SYSTEM</Text>
          <Text style={styles.eloDesc}>
            Beating a stronger opponent earns more points. Starting ELO is 1000.
            K-factor: 32 — controls rating sensitivity per match.
          </Text>
        </Animated.View>

        {/* Play Again */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <TouchableOpacity style={styles.playAgainButton} onPress={handlePlayAgain} activeOpacity={0.8}>
            <Text style={styles.playAgainText}>⚡ PLAY AGAIN</Text>
          </TouchableOpacity>
        </Animated.View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020818' },
  scroll: { padding: 20, gap: 16 },
  winnerSection: {
    alignItems: 'center',
    paddingVertical: 28,
    backgroundColor: '#040d2a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#00aaff',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },
  crown: { fontSize: 52, marginBottom: 8 },
  winnerLabel: {
    color: '#00aaff',
    fontSize: 11,
    letterSpacing: 6,
    fontWeight: '800',
  },
  winnerName: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 4,
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  winnerSub: {
    color: '#1a4a8a',
    fontSize: 12,
    marginTop: 4,
  },
  glowLine: {
    width: 80,
    height: 2,
    backgroundColor: '#00aaff',
    marginTop: 16,
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  cardsContainer: { gap: 12 },
  playerCard: {
    backgroundColor: '#040d2a',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#0a2a6e',
  },
  winnerCard: {
    borderColor: '#00aaff',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  winnerBadge: {
    position: 'absolute',
    top: -1,
    right: 16,
    backgroundColor: '#00aaff',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  winnerBadgeText: {
    color: '#000',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 2,
  },
  cardName: {
    color: '#1a4a8a',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
  },
  cardNameWinner: { color: '#ffffff' },
  cardDivider: {
    height: 1,
    backgroundColor: '#0a2a6e',
    marginVertical: 12,
  },
  statGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '900',
  },
  statKey: {
    color: '#1a4a8a',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 2,
  },
  eloBox: {
    backgroundColor: '#040d2a',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#0a2a6e',
    gap: 6,
  },
  eloTitle: {
    color: '#00aaff',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  eloDesc: {
    color: '#1a4a8a',
    fontSize: 12,
    lineHeight: 18,
  },
  playAgainButton: {
    backgroundColor: '#00aaff',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  playAgainText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
  },
})