const HIGHSCORE_KEY = 'snake-game-highscore'

export const getHighScore = (): number => {
  try {
    const stored = localStorage.getItem(HIGHSCORE_KEY)
    return stored ? parseInt(stored, 10) : 0
  } catch (error) {
    console.error('Error reading high score from localStorage:', error)
    return 0
  }
}

export const saveHighScore = (score: number): void => {
  try {
    localStorage.setItem(HIGHSCORE_KEY, score.toString())
  } catch (error) {
    console.error('Error saving high score to localStorage:', error)
  }
}
