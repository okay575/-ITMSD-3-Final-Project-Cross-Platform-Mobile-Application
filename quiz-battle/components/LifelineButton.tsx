// components/LifelineButton.tsx
// ⚠️ THIS IS THE LIVE CHALLENGE COMPONENT
// During your defense, instructor will ask you to activate this.
// A lifeline eliminates 2 wrong answers but HALVES your points.

import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'

interface LifelineButtonProps {
  used: boolean           // has this lifeline been used already?
  onUse: () => void       // called when player taps the lifeline
}

export function LifelineButton({ used, onUse }: LifelineButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.button, used && styles.used]}
      onPress={onUse}
      disabled={used}
    >
      <Text style={styles.text}>
        {used ? '✓ Lifeline Used' : '💡 50/50 Lifeline'}
      </Text>
      {!used && (
        <Text style={styles.warning}>(-50% points)</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#e6b800',
    borderRadius: 10,
    padding: 12,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  used: {
    backgroundColor: '#444',
  },
  text: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 14,
  },
  warning: {
    color: '#333',
    fontSize: 11,
    marginTop: 2,
  },
})