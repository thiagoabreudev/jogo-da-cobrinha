export interface Position {
  x: number
  y: number
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

export type GameState = 'MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER'

export interface DifficultyLevel {
  level: number
  speed: number // ms entre cada movimento
  obstacleCount: number
}

export interface GameConfig {
  gridSize: number // número de células por lado (ex: 20x20)
  cellSize: number // tamanho de cada célula em pixels
  initialLength: number // tamanho inicial da cobrinha
  pointsPerFood: number // pontos ganhos ao comer
  pointsToLevelUp: number // pontos necessários para subir de nível
}

export interface Obstacle extends Position {}

export const DIFFICULTY_LEVELS: Record<number, DifficultyLevel> = {
  1: { level: 1, speed: 200, obstacleCount: 0 },
  2: { level: 2, speed: 160, obstacleCount: 3 },
  3: { level: 3, speed: 140, obstacleCount: 5 },
  4: { level: 4, speed: 110, obstacleCount: 8 },
  5: { level: 5, speed: 80, obstacleCount: 12 },
}

export const DEFAULT_CONFIG: GameConfig = {
  gridSize: 20,
  cellSize: 24,
  initialLength: 3,
  pointsPerFood: 10,
  pointsToLevelUp: 50,
}
