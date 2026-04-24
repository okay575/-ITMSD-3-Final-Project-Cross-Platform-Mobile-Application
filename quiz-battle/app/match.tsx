// app/match.tsx

import React, { useState, useEffect, useRef } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useGame } from '../context/GameContext'
import { Player, Question } from '../utils/fsm'
import { ScoreBoard } from '../components/ScoreBoard'
import { QuestionCard } from '../components/QuestionCard'
import { TimerBar } from '../components/TimerBar'
import { LifelineButton } from '../components/LifelineButton'
import { useTimer } from '../hooks/useTimer'
import { getRandomQuestions } from '../utils/questions'
import { calculatePoints, updateElo } from '../utils/elo'

export default function MatchScreen() {
  const router = useRouter()
  const { game, dispatch } = useGame()

  const allQuestions = useRef<Question[]>(getRandomQuestions(15))
  const roundEndedRef = useRef(false)

  const [timeRemaining, setTimeRemaining] = useState(15)
  const [p1Answer, setP1Answer] = useState<number | null>(null)
  const [p2Answer, setP2Answer] = useState<number | null>(null)
  const [roundOver, setRoundOver] = useState(false)
  const [p1LifelineUsed, setP1LifelineUsed] = useState(false)
  const [p2LifelineUsed, setP2LifelineUsed] = useState(false)
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([])

  const currentQuestion = allQuestions.current[game.currentRound - 1]

  // ─── RESET LOCAL STATE WHEN ROUND CHANGES ─────────────────────────────────
  useEffect(() => {
    roundEndedRef.current = false
    setTimeRemaining(15)
    setP1Answer(null)
    setP2Answer(null)
    setRoundOver(false)
    setP1LifelineUsed(false)
    setP2LifelineUsed(false)
    setEliminatedOptions([])
  }, [game.currentRound])

  // ─── RESHUFFLE ON NEW GAME ─────────────────────────────────────────────────
  useEffect(() => {
    if (
      game.currentRound === 1 &&
      game.players[0].score === 0 &&
      game.players[1].score === 0
    ) {
      allQuestions.current = getRandomQuestions(15)
    }
  }, [game.currentRound])

  // ─── TIMER ────────────────────────────────────────────────────────────────
  useTimer({
    isActive: !roundOver,
    timeRemaining,
    onTick: (newTime) => setTimeRemaining(newTime),
    onExpire: () => handleRoundEnd(),
  })

  // ─── AUTO END WHEN BOTH ANSWER ─────────────────────────────────────────────
  useEffect(() => {
    if (p1Answer !== null && p2Answer !== null) {
      handleRoundEnd()
    }
  }, [p1Answer, p2Answer])

  // ─── ROUND END LOGIC ──────────────────────────────────────────────────────
  function handleRoundEnd() {
    if (roundEndedRef.current) return
    roundEndedRef.current = true
    setRoundOver(true)

    dispatch({ type: 'TIME_UP' })

    const correct = currentQuestion.correctIndex
    const p1Correct = p1Answer === correct
    const p2Correct = p2Answer === correct

    const result =
      p1Correct && !p2Correct ? 'player1' :
      p2Correct && !p1Correct ? 'player2' :
      'draw'

    const { player1Elo, player2Elo } = updateElo(
      game.players[0].elo,
      game.players[1].elo,
      result
    )

    const p1Multiplier = p1LifelineUsed ? 0.5 : 1
    const p2Multiplier = p2LifelineUsed ? 0.5 : 1

    const p1Points = Math.floor(
      calculatePoints(p1Correct, game.players[0].streak, timeRemaining) * p1Multiplier
    )
    const p2Points = Math.floor(
      calculatePoints(p2Correct, game.players[1].streak, timeRemaining) * p2Multiplier
    )

    const updatedPlayers: [Player, Player] = [
      {
        ...game.players[0],
        score: game.players[0].score + p1Points,
        elo: player1Elo,
        streak: p1Correct ? game.players[0].streak + 1 : 0,
      },
      {
        ...game.players[1],
        score: game.players[1].score + p2Points,
        elo: player2Elo,
        streak: p2Correct ? game.players[1].streak + 1 : 0,
      },
    ]

    dispatch({
      type: 'UPDATE_PLAYERS',
      payload: { players: updatedPlayers }
    })
  }

  // ─── NEXT ROUND OR END GAME ───────────────────────────────────────────────
  function handleNext() {
    if (game.currentRound >= game.totalRounds) {
      dispatch({ type: 'NEXT_ROUND' })
      router.push('/results')
    } else {
      dispatch({ type: 'NEXT_ROUND' })
      dispatch({ type: 'START_ROUND' })
    }
  }

  // ─── LIFELINE LOGIC ───────────────────────────────────────────────────────
  function handleLifeline(playerId: 'p1' | 'p2') {
    if (playerId === 'p1') setP1LifelineUsed(true)
    else setP2LifelineUsed(true)

    const wrongOptions = currentQuestion.options
      .map((_, i) => i)
      .filter(i => i !== currentQuestion.correctIndex)

    const toEliminate = wrongOptions
      .sort(() => Math.random() - 0.5)
      .slice(0, 2)

    setEliminatedOptions(toEliminate)
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScoreBoard
        players={game.players}
        currentRound={game.currentRound}
        totalRounds={game.totalRounds}
      />

      <TimerBar timeRemaining={timeRemaining} totalTime={15} />

      {currentQuestion && (
        <QuestionCard
          question={{
            ...currentQuestion,
            options: currentQuestion.options.map((opt, i) =>
              eliminatedOptions.includes(i) ? '——' : opt
            ),
          }}
          selectedIndex={p1Answer}
          correctIndex={roundOver ? currentQuestion.correctIndex : null}
          onAnswer={(index) => {
            if (p1Answer === null) setP1Answer(index)
          }}
        />
      )}

      {!roundOver && (
        <View style={styles.lifelineRow}>
          <View style={styles.lifelineCol}>
            <Text style={styles.lifelineLabel}>P1 Lifeline</Text>
            <LifelineButton
              used={p1LifelineUsed}
              onUse={() => handleLifeline('p1')}
            />
          </View>
          <View style={styles.lifelineCol}>
            <Text style={styles.lifelineLabel}>P2 Lifeline</Text>
            <LifelineButton
              used={p2LifelineUsed}
              onUse={() => handleLifeline('p2')}
            />
          </View>
        </View>
      )}

      {!roundOver && (
        <View style={styles.p2Row}>
          <Text style={styles.p2Label}>Player 2 — tap your answer:</Text>
          <View style={styles.p2Buttons}>
            {currentQuestion?.options.map((_, i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.p2Button,
                  p2Answer === i && styles.p2ButtonSelected,
                  eliminatedOptions.includes(i) && styles.p2ButtonEliminated,
                ]}
                onPress={() => { if (p2Answer === null) setP2Answer(i) }}
                disabled={p2Answer !== null || eliminatedOptions.includes(i)}
              >
                <Text style={styles.p2ButtonText}>
                  {['A', 'B', 'C', 'D'][i]}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {roundOver && (
        <View style={styles.resultBanner}>
          <Text style={styles.resultText}>
            {p1Answer === currentQuestion?.correctIndex ? '✅ P1 Correct!' : '❌ P1 Wrong'}
            {'   '}
            {p2Answer === currentQuestion?.correctIndex ? '✅ P2 Correct!' : '❌ P2 Wrong'}
          </Text>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextText}>
              {game.currentRound >= game.totalRounds ? 'SEE RESULTS →' : 'NEXT ROUND →'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a1a' },
  lifelineRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  lifelineCol: { alignItems: 'center', flex: 1 },
  lifelineLabel: { color: '#aaa', fontSize: 11, marginBottom: 4 },
  p2Row: {
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 12,
  },
  p2Label: { color: '#aaa', fontSize: 12, marginBottom: 8 },
  p2Buttons: { flexDirection: 'row', gap: 8 },
  p2Button: {
    flex: 1, backgroundColor: '#0f3460',
    borderRadius: 8, padding: 12, alignItems: 'center',
  },
  p2ButtonSelected: { backgroundColor: '#533483' },
  p2ButtonEliminated: { backgroundColor: '#222', opacity: 0.4 },
  p2ButtonText: { color: '#fff', fontWeight: 'bold' },
  resultBanner: {
    margin: 16, backgroundColor: '#16213e',
    borderRadius: 12, padding: 16, alignItems: 'center', gap: 12,
  },
  resultText: { color: '#fff', fontSize: 15, textAlign: 'center' },
  nextButton: {
    backgroundColor: '#FFD700', borderRadius: 10,
    paddingHorizontal: 32, paddingVertical: 12,
  },
  nextText: { color: '#000', fontWeight: 'bold', fontSize: 15 },
})