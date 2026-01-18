<template>
  <div class="min-h-screen">
    <!-- Menu -->
    <GameMenu
      v-if="gameState === 'MENU'"
      :high-score="highScore"
      @start-game="handleStartGame"
    />

    <!-- Jogo em andamento ou pausado -->
    <div
      v-if="gameState === 'PLAYING' || gameState === 'PAUSED'"
      ref="gameContainer"
      class="min-h-screen flex flex-col"
    >
      <ScorePanel
        :score="score"
        :high-score="highScore"
        :level="level"
        :is-paused="gameState === 'PAUSED'"
        @toggle-pause="pauseGame"
        @quit-game="returnToMenu"
      />

      <GameBoard
        :snake="snake"
        :food="food"
        :obstacles="obstacles"
        :direction="direction"
        :is-paused="gameState === 'PAUSED'"
      />

      <!-- Controles Mobile (botões direcionais) -->
      <MobileControls
        :is-touch-device="isTouchDevice"
        @change-direction="handleMobileDirectionChange"
      />
    </div>

    <!-- Game Over -->
    <div v-if="gameState === 'GAME_OVER'" class="min-h-screen flex flex-col">
      <ScorePanel
        :score="score"
        :high-score="highScore"
        :level="level"
        :is-paused="false"
        @toggle-pause="() => {}"
        @quit-game="returnToMenu"
      />

      <GameBoard
        :snake="snake"
        :food="food"
        :obstacles="obstacles"
        :direction="direction"
        :is-paused="false"
      />

      <GameOver
        :score="score"
        :high-score="highScore"
        :is-new-high-score="isNewHighScore"
        @play-again="handlePlayAgain"
        @back-to-menu="returnToMenu"
      />

      <!-- Controles Mobile também visíveis no game over (mas não funcionais) -->
      <MobileControls
        :is-touch-device="isTouchDevice"
        @change-direction="() => {}"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import GameMenu from './components/GameMenu.vue'
import GameBoard from './components/GameBoard.vue'
import ScorePanel from './components/ScorePanel.vue'
import GameOver from './components/GameOver.vue'
import MobileControls from './components/MobileControls.vue'
import { useGame } from './composables/useGame'
import { useTouchControls } from './composables/useTouchControls'
import type { Direction } from './types/game'

const {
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
  changeDirection,
  startGame,
  pauseGame,
  returnToMenu,
} = useGame()

// Touch controls para dispositivos móveis
const gameContainer = ref<HTMLElement | null>(null)
const { isTouchDevice, setupTouchListeners, removeTouchListeners } = useTouchControls(
  (dir: Direction) => {
    if (gameState.value === 'PLAYING') {
      changeDirection(dir)
    }
  }
)

const handleMobileDirectionChange = (dir: Direction) => {
  if (gameState.value === 'PLAYING') {
    changeDirection(dir)
  }
}

const handleStartGame = (selectedLevel: number) => {
  startGame(selectedLevel)
}

const handlePlayAgain = () => {
  startGame(startingLevel.value)
}

const handleKeyDown = (event: KeyboardEvent) => {
  // Prevenir scroll da página com as setas
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(event.key)) {
    event.preventDefault()
  }

  // Pausar com ESC ou Espaço
  if (event.key === 'Escape' || event.key === ' ') {
    if (gameState.value === 'PLAYING' || gameState.value === 'PAUSED') {
      pauseGame()
    }
    return
  }

  // Controles direcionais apenas quando jogando
  if (gameState.value !== 'PLAYING') return

  switch (event.key) {
    case 'ArrowUp':
    case 'w':
    case 'W':
      changeDirection('UP')
      break
    case 'ArrowDown':
    case 's':
    case 'S':
      changeDirection('DOWN')
      break
    case 'ArrowLeft':
    case 'a':
    case 'A':
      changeDirection('LEFT')
      break
    case 'ArrowRight':
    case 'd':
    case 'D':
      changeDirection('RIGHT')
      break
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeyDown)

  // Configurar touch listeners para swipe em dispositivos móveis
  if (gameContainer.value) {
    setupTouchListeners(gameContainer.value)
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)

  // Remover touch listeners
  if (gameContainer.value) {
    removeTouchListeners(gameContainer.value)
  }
})
</script>
