import { ref } from 'vue'
import type { Position, Direction, Obstacle } from '../types/game'
import { DEFAULT_CONFIG } from '../types/game'

export function useSnake() {
  const snake = ref<Position[]>([])
  const direction = ref<Direction>('RIGHT')
  const nextDirection = ref<Direction>('RIGHT')

  const initSnake = () => {
    const center = Math.floor(DEFAULT_CONFIG.gridSize / 2)
    snake.value = []
    for (let i = 0; i < DEFAULT_CONFIG.initialLength; i++) {
      snake.value.push({ x: center - i, y: center })
    }
    direction.value = 'RIGHT'
    nextDirection.value = 'RIGHT'
  }

  const changeDirection = (newDirection: Direction) => {
    const opposites: Record<Direction, Direction> = {
      UP: 'DOWN',
      DOWN: 'UP',
      LEFT: 'RIGHT',
      RIGHT: 'LEFT',
    }

    if (opposites[direction.value] !== newDirection) {
      nextDirection.value = newDirection
    }
  }

  const move = (): Position => {
    direction.value = nextDirection.value

    const head = snake.value[0]
    let newHead: Position

    switch (direction.value) {
      case 'UP':
        newHead = { x: head.x, y: head.y - 1 }
        break
      case 'DOWN':
        newHead = { x: head.x, y: head.y + 1 }
        break
      case 'LEFT':
        newHead = { x: head.x - 1, y: head.y }
        break
      case 'RIGHT':
        newHead = { x: head.x + 1, y: head.y }
        break
    }

    snake.value.unshift(newHead)
    const tail = snake.value.pop()!

    return tail
  }

  const grow = () => {
    const tail = snake.value[snake.value.length - 1]
    snake.value.push({ ...tail })
  }

  const checkWallCollision = (): boolean => {
    const head = snake.value[0]
    return (
      head.x < 0 ||
      head.x >= DEFAULT_CONFIG.gridSize ||
      head.y < 0 ||
      head.y >= DEFAULT_CONFIG.gridSize
    )
  }

  const checkSelfCollision = (): boolean => {
    const head = snake.value[0]
    return snake.value.slice(1).some(segment =>
      segment.x === head.x && segment.y === head.y
    )
  }

  const checkObstacleCollision = (obstacles: Obstacle[]): boolean => {
    const head = snake.value[0]
    return obstacles.some(obstacle =>
      obstacle.x === head.x && obstacle.y === head.y
    )
  }

  return {
    snake,
    direction,
    initSnake,
    changeDirection,
    move,
    grow,
    checkWallCollision,
    checkSelfCollision,
    checkObstacleCollision,
  }
}
