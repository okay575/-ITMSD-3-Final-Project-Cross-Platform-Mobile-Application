// components/QuestionCard.tsx

import React, { useEffect, useRef } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native'
import { Question } from '../utils/fsm'

interface QuestionCardProps {
  question: Question
  selectedIndex: number | null
  correctIndex: number | null
  onAnswer: (index: number) => void
}

export function QuestionCard({
  question, selectedIndex, correctIndex, onAnswer
}: QuestionCardProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(20)).current

  useEffect(() => {
    fadeAnim.setValue(0)
    slideAnim.setValue(20)
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 60, friction: 8, useNativeDriver: true }),
    ]).start()
  }, [question.id])

  function getOptionStyle(index: number) {
    if (correctIndex !== null) {
      if (index === correctIndex) return [styles.option, styles.correct]
      if (index === selectedIndex) return [styles.option, styles.wrong]
      return [styles.option, styles.dimmed]
    }
    if (index === selectedIndex) return [styles.option, styles.selected]
    return [styles.option]
  }

  function getTextStyle(index: number) {
    if (correctIndex !== null) {
      if (index === correctIndex) return styles.correctText
      if (index === selectedIndex) return styles.wrongText
      return styles.dimmedText
    }
    if (index === selectedIndex) return styles.selectedText
    return styles.optionText
  }

  return (
    <Animated.View style={[styles.container, {
      opacity: fadeAnim,
      transform: [{ translateY: slideAnim }]
    }]}>
      {/* Question number tag */}
      <View style={styles.questionTag}>
        <Text style={styles.questionTagText}>QUESTION</Text>
      </View>

      <Text style={styles.question}>{question.text}</Text>

      <View style={styles.options}>
        {question.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getOptionStyle(index)}
            onPress={() => onAnswer(index)}
            disabled={selectedIndex !== null || correctIndex !== null}
            activeOpacity={0.7}
          >
            <View style={styles.optionLetter}>
              <Text style={styles.optionLetterText}>
                {['A', 'B', 'C', 'D'][index]}
              </Text>
            </View>
            <Text style={[getTextStyle(index), styles.optionTextBase]} numberOfLines={2}>
              {option}
            </Text>
            {correctIndex !== null && index === correctIndex && (
              <Text style={styles.checkmark}>✓</Text>
            )}
            {correctIndex !== null && index === selectedIndex && index !== correctIndex && (
              <Text style={styles.crossmark}>✗</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    margin: 12,
    backgroundColor: '#040d2a',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#0a2a6e',
  },
  questionTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#00aaff22',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#00aaff44',
  },
  questionTagText: {
    color: '#00aaff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 3,
  },
  question: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 16,
    lineHeight: 24,
  },
  options: { gap: 8 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0a1a3a',
    borderRadius: 10,
    padding: 12,
    gap: 10,
    borderWidth: 1,
    borderColor: '#0a2a6e',
  },
  selected: {
    backgroundColor: '#003366',
    borderColor: '#00aaff',
    shadowColor: '#00aaff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  correct: {
    backgroundColor: '#003322',
    borderColor: '#00ff88',
    shadowColor: '#00ff88',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  wrong: {
    backgroundColor: '#330011',
    borderColor: '#ff4444',
  },
  dimmed: {
    opacity: 0.35,
  },
  optionLetter: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: '#0a2a6e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionLetterText: {
    color: '#00aaff',
    fontSize: 11,
    fontWeight: '900',
  },
  optionTextBase: {
    flex: 1,
    fontSize: 14,
  },
  optionText: { color: '#7a9acc' },
  selectedText: { color: '#ffffff', fontWeight: '700' },
  correctText: { color: '#00ff88', fontWeight: '700' },
  wrongText: { color: '#ff4444' },
  dimmedText: { color: '#1a3a6a' },
  checkmark: {
    color: '#00ff88',
    fontSize: 18,
    fontWeight: '900',
  },
  crossmark: {
    color: '#ff4444',
    fontSize: 18,
    fontWeight: '900',
  },
})