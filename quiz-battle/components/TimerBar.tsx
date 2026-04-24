// components/TimerBar.tsx

import React, { useEffect, useRef } from 'react'
import { View, Text, Animated, StyleSheet } from 'react-native'

interface TimerBarProps {
  timeRemaining: number
  totalTime: number
}

export function TimerBar({ timeRemaining, totalTime }: TimerBarProps) {

  const animatedWidth = useRef(new Animated.Value(1)).current

  useEffect(() => {
    const fraction = timeRemaining / totalTime

    Animated.timing(animatedWidth, {
      toValue: fraction,
      duration: 800,
      useNativeDriver: false,
    }).start()
  }, [timeRemaining])

  const barColor = timeRemaining > 10
    ? '#4CAF50'
    : timeRemaining > 5
    ? '#FFC107'
    : '#F44336'

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.bar,
          {
            width: animatedWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            }),
            backgroundColor: barColor,
          }
        ]}
      />
      <Text style={styles.text}>{timeRemaining}s</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 24,
    backgroundColor: '#e0e0e0',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  bar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: 12,
  },
  text: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 12,
    color: '#333',
    zIndex: 1,
  },
})