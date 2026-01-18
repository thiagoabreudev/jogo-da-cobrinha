import { ref, computed } from 'vue'
import { getHighScore, saveHighScore } from '../utils/localStorage'
import { DEFAULT_CONFIG } from '../types/game'

export function useScore() {
  const score = ref(0)
  const highScore = ref(getHighScore())
  const level = ref(1)

  const resetScore = () => {
    score.value = 0
    level.value = 1
  }

  const addPoints = (points: number) => {
    score.value += points

    if (score.value > highScore.value) {
      highScore.value = score.value
      saveHighScore(highScore.value)
    }
  }

  const checkLevelUp = () => {
    const newLevel = Math.floor(score.value / DEFAULT_CONFIG.pointsToLevelUp) + 1
    if (newLevel > level.value && newLevel <= 5) {
      level.value = newLevel
      return true
    }
    return false
  }

  const isNewHighScore = computed(() => score.value >= highScore.value && score.value > 0)

  return {
    score,
    highScore,
    level,
    resetScore,
    addPoints,
    checkLevelUp,
    isNewHighScore,
  }
}
