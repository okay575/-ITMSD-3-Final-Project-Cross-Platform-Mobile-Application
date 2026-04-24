// hooks/useTimer.ts

import { useEffect, useRef } from 'react'

// ─── WHAT IS A CUSTOM HOOK? ───────────────────────────────────────────────────
// A custom hook is just a function that starts with "use" and contains
// React hook logic. We extract it here so any component can use a timer
// without duplicating the logic.

// ─── PARAMETERS ──────────────────────────────────────────────────────────────
// isActive   → should the timer be counting down right now?
// onTick     → called every second with the new time value
// onExpire   → called when timer reaches 0

interface UseTimerProps {
  isActive: boolean
  timeRemaining: number
  onTick: (newTime: number) => void
  onExpire: () => void
}

export function useTimer({
  isActive,
  timeRemaining,
  onTick,
  onExpire,
}: UseTimerProps) {

  // ─── useRef ────────────────────────────────────────────────────────────────
  // useRef stores a value that persists across renders WITHOUT causing re-renders.
  // Perfect for storing the interval ID — we need it to clear the timer later
  // but we don't want storing it to trigger a re-render.

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {

    // If timer should not be running, clear any existing interval and stop
    if (!isActive || timeRemaining <= 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }

      // If time just hit 0, fire the onExpire callback
      if (timeRemaining === 0 && isActive) {
        onExpire()
      }
      return
    }

    // Start a new interval that fires every 1000ms (1 second)
    intervalRef.current = setInterval(() => {
      const newTime = timeRemaining - 1

      if (newTime <= 0) {
        // Timer expired — clear interval and notify
        clearInterval(intervalRef.current!)
        intervalRef.current = null
        onTick(0)
        onExpire()
      } else {
        // Still counting — notify with new time
        onTick(newTime)
      }
    }, 1000)

    // ─── CLEANUP FUNCTION ──────────────────────────────────────────────────
    // This runs when the component unmounts OR before the effect runs again.
    // CRITICAL: Without this, you'd have multiple intervals running at once!
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

  }, [isActive, timeRemaining]) // re-run when these values change
}