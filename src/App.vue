<template>
  <div class="min-h-screen">
    <!-- Menu -->
    <GameMenu
      v-if="gameState === 'MENU'"
      :high-score="highScore"
      @start-game="handleStartGame"
    />

    <!-- Jogo em andamento ou pausado -->
    <div v-if="gameState === 'PLAYING' || gameState === 'PAUSED'" class="min-h-screen flex flex-col">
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
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import GameMenu from './components/GameMenu.vue'
import GameBoard from './components/GameBoard.vue'
import ScorePanel from './components/ScorePanel.vue'
import GameOver from './components/GameOver.vue'
import { useGame } from './composables/useGame'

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
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeyDown)
})
</script>
