// app/index.tsx

import React, { useState, useEffect, useRef } from 'react'
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform,
  Animated, Dimensions
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useGame } from '../context/GameContext'
import { Player } from '../utils/fsm'

const { width } = Dimensions.get('window')

function LobbyScreen() {
  const router = useRouter()
  const { game, dispatch } = useGame()
  const [p1Name, setP1Name] = useState('Player 1')
  const [p2Name, setP2Name] = useState('Player 2')

  // Animations
  const titleAnim = useRef(new Animated.Value(0)).current
  const pulseAnim = useRef(new Animated.Value(1)).current
  const glowAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    // Title slide in
    Animated.spring(titleAnim, {
      toValue: 1,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start()

    // Pulse the VS text
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.2, duration: 800, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    ).start()

    // Glow animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1500, useNativeDriver: false }),
      ])
    ).start()
  }, [])

  function handleStart() {
    const updatedPlayers: [Player, Player] = [
      { ...game.players[0], name: p1Name || 'Player 1' },
      { ...game.players[1], name: p2Name || 'Player 2' },
    ]
    dispatch({ type: 'UPDATE_PLAYERS', payload: { players: updatedPlayers } })
    dispatch({ type: 'START_MATCH' })
    dispatch({ type: 'START_ROUND' })
    router.push('/match')
  }

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#0a2a6e', '#00aaff'],
  })

  return (
    <SafeAreaView style={styles.container}>
      {/* Background grid lines for intensity */}
      <View style={styles.gridOverlay}>
        {Array.from({ length: 10 }).map((_, i) => (
          <View key={i} style={[styles.gridLine, { top: i * 100 }]} />
        ))}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.inner}
      >
        {/* Header */}
        <Animated.View style={[styles.titleContainer, {
          opacity: titleAnim,
          transform: [{ translateY: titleAnim.interpolate({ inputRange: [0, 1], outputRange: [-50, 0] }) }]
        }]}>
          <Text style={styles.topLabel}>⚡ KNOWLEDGE BATTLE ⚡</Text>
          <Text style={styles.title}>QUIZ</Text>
          <Text style={styles.titleAccent}>BATTLE</Text>
          <View style={styles.titleUnderline} />
        </Animated.View>

        {/* Player inputs */}
        <View style={styles.playersContainer}>
          {/* Player 1 */}
          <Animated.View style={[styles.playerSlot, { borderColor }]}>
            <Text style={styles.playerTag}>◀ PLAYER 1</Text>
            <TextInput
              style={styles.input}
              value={p1Name}
              onChangeText={setP1Name}
              placeholder="Enter name..."
              placeholderTextColor="#1a4a8a"
              maxLength={12}
              selectionColor="#00aaff"
            />
          </Animated.View>

          {/* VS */}
          <Animated.View style={[styles.vsContainer, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.vsCircle}>
              <Text style={styles.vsText}>VS</Text>
            </View>
          </Animated.View>

          {/* Player 2 */}
          <Animated.View style={[styles.playerSlot, styles.playerSlot2, { borderColor }]}>
            <Text style={[styles.playerTag, styles.playerTag2]}>PLAYER 2 ▶</Text>
            <TextInput
              style={[styles.input, styles.input2]}
              value={p2Name}
              onChangeText={setP2Name}
              placeholder="Enter name..."
              placeholderTextColor="#1a4a8a"
              maxLength={12}
              selectionColor="#00aaff"
            />
          </Animated.View>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNum}>5</Text>
            <Text style={styles.statLabel}>ROUNDS</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>15s</Text>
            <Text style={styles.statLabel}>PER Q</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>ELO</Text>
            <Text style={styles.statLabel}>RANKED</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statNum}>50/50</Text>
            <Text style={styles.statLabel}>LIFELINE</Text>
          </View>
        </View>

        {/* Start button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <View style={styles.startButtonInner}>
            <Text style={styles.startText}>⚔️  START BATTLE</Text>
          </View>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default function App() {
  return <LobbyScreen />
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020818',
  },
  gridOverlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gridLine: {
    position: 'absolute',
    width: '100%',
    height: 1,
    backgroundColor: '#0a2a6e',
    opacity: 0.4,
  },
  inner: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 20,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },
  topLabel: {
    color: '#00aaff',
    fontSize: 11,
    letterSpacing: 4,
    marginBottom: 4,
    fontWeight: '600',
  },
  title: {
    fontSize: 64,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 8,
    lineHeight: 64,
  },
  titleAccent: {
    fontSize: 64,
    fontWeight: '900',
    color: '#00aaff',
    letterSpacing: 8,
    lineHeight: 64,
    textShadowColor: '#00aaff',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  titleUnderline: {
    width: 120,
    height: 3,
    backgroundColor: '#00aaff',
    marginTop: 8,
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  playersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  playerSlot: {
    flex: 1,
    backgroundColor: '#040d2a',
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
  },
  playerSlot2: {
    alignItems: 'flex-end',
  },
  playerTag: {
    color: '#00aaff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 6,
  },
  playerTag2: {
    textAlign: 'right',
  },
  input: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    padding: 0,
  },
  input2: {
    textAlign: 'right',
  },
  vsContainer: {
    alignItems: 'center',
  },
  vsCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#00aaff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  vsText: {
    color: '#000',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#040d2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#0a2a6e',
    padding: 14,
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNum: {
    color: '#00aaff',
    fontSize: 16,
    fontWeight: '900',
  },
  statLabel: {
    color: '#1a4a8a',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#0a2a6e',
  },
  startButton: {
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  startButtonInner: {
    backgroundColor: '#00aaff',
    padding: 18,
    alignItems: 'center',
    borderRadius: 14,
  },
  startText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
  },
})