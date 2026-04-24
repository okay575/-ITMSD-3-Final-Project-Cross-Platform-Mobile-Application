// app/_layout.tsx
import { Stack } from 'expo-router'
import { GameProvider } from '../context/GameContext'

export default function RootLayout() {
  return (
    <GameProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0a0a1a' },
          headerTintColor: '#FFD700',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="index" options={{ title: '⚡ Quiz Battle', headerShown: false }} />
        <Stack.Screen name="match" options={{ title: 'Battle', headerShown: false }} />
        <Stack.Screen name="results" options={{ title: 'Results', headerShown: false }} />
      </Stack>
    </GameProvider>
  )
}