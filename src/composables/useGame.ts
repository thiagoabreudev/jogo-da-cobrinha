import { ref, computed } from 'vue'
import type { GameState, Position, Obstacle } from '../types/game'
import { DEFAULT_CONFIG, DIFFICULTY_LEVELS } from '../types/game'
import { useSnake } from './useSnake'
import { useScore } from './useScore'

export function useGame() {
  const gameState = ref<GameState>('MENU')
  const food = ref<Position | null>(null)
  const obstacles = ref<Obstacle[]>([])
  const startingLevel = ref(1)

  let gameInterval: number | null = null

  const {
    snake,
    direction,
    initSnake,
    changeDirection,
    move,
    grow,
    checkWallCollision,
    checkSelfCollision,
    checkObstacleCollision,
  } = useSnake()

  const {
    score,
    highScore,
    level,
    resetScore,
    addPoints,
    checkLevelUp,
    isNewHighScore,
  } = useScore()

  const currentSpeed = computed(() => {
    return DIFFICULTY_LEVELS[level.value]?.speed || 200
  })

  const generateFood = () => {
    let newFood: Position
    let attempts = 0
    const maxAttempts = 100

    do {
      newFood = {
        x: Math.floor(Math.random() * DEFAULT_CONFIG.gridSize),
        y: Math.floor(Math.random() * DEFAULT_CONFIG.gridSize),
      }
      attempts++
    } while (
      attempts < maxAttempts &&
      (isPositionOccupied(newFood) || isPositionObstacle(newFood))
    )

    food.value = newFood
  }

  const generateObstacles = (count: number) => {
    obstacles.value = []
    let attempts = 0
    const maxAttempts = count * 10

    while (obstacles.value.length < count && attempts < maxAttempts) {
      const obstacle: Obstacle = {
        x: Math.floor(Math.random() * DEFAULT_CONFIG.gridSize),
        y: Math.floor(Math.random() * DEFAULT_CONFIG.gridSize),
      }

      if (!isPositionOccupied(obstacle) && !isPositionObstacle(obstacle)) {
        obstacles.value.push(obstacle)
      }
      attempts++
    }
  }

  const isPositionOccupied = (pos: Position): boolean => {
    return snake.value.some(segment => segment.x === pos.x && segment.y === pos.y)
  }

  const isPositionObstacle = (pos: Position): boolean => {
    return obstacles.value.some(obstacle => obstacle.x === pos.x && obstacle.y === pos.y)
  }

  const checkFoodCollision = (): boolean => {
    if (!food.value) return false
    const head = snake.value[0]
    return head.x === food.value.x && head.y === food.value.y
  }

  const gameLoop = () => {
    if (gameState.value !== 'PLAYING') return

    move()

    if (checkWallCollision() || checkSelfCollision() || checkObstacleCollision(obstacles.value)) {
      endGame()
      return
    }

    if (checkFoodCollision()) {
      grow()
      addPoints(DEFAULT_CONFIG.pointsPerFood)
      generateFood()

      const leveledUp = checkLevelUp()
      if (leveledUp) {
        const obstacleCount = DIFFICULTY_LEVELS[level.value]?.obstacleCount || 0
        generateObstacles(obstacleCount)
        restartGameLoop()
      }
    }
  }

  const restartGameLoop = () => {
    if (gameInterval !== null) {
      clearInterval(gameInterval)
    }
    gameInterval = window.setInterval(gameLoop, currentSpeed.value)
  }

  const startGame = (initialLevel: number = 1) => {
    startingLevel.value = initialLevel
    resetScore()
    level.value = initialLevel
    initSnake()

    const obstacleCount = DIFFICULTY_LEVELS[initialLevel]?.obstacleCount || 0
    generateObstacles(obstacleCount)
    generateFood()

    gameState.value = 'PLAYING'
    restartGameLoop()
  }

  const pauseGame = () => {
    if (gameState.value === 'PLAYING') {
      gameState.value = 'PAUSED'
      if (gameInterval !== null) {
        clearInterval(gameInterval)
        gameInterval = null
      }
    } else if (gameState.value === 'PAUSED') {
      gameState.value = 'PLAYING'
      restartGameLoop()
    }
  }

  const endGame = () => {
    gameState.value = 'GAME_OVER'
    if (gameInterval !== null) {
      clearInterval(gameInterval)
      gameInterval = null
    }
  }

  const returnToMenu = () => {
    gameState.value = 'MENU'
    if (gameInterval !== null) {
      clearInterval(gameInterval)
      gameInterval = null
    }
    resetScore()
  }

  return {
    gameState,
    snake,
    direction,
    food,
    obstacles,
    score,
    highScore,
    level,
    startingLevel,
    isNewHighScore,
    currentSpeed,
    changeDirection,
    startGame,
    pauseGame,
    endGame,
    returnToMenu,
  }
}
