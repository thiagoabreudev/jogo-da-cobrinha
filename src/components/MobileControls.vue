<template>
  <div
    v-if="isTouchDevice"
    class="fixed bottom-6 right-6 z-50 select-none"
    @touchstart.prevent
  >
    <div class="relative w-40 h-40">
      <!-- Botão UP -->
      <button
        @touchstart.prevent="() => handleDirection('UP')"
        @mousedown.prevent="() => handleDirection('UP')"
        class="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 bg-slate-800/80 hover:bg-slate-700/80 active:bg-slate-600/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border-2 border-slate-600/50 transition-all active:scale-95"
        aria-label="Mover para cima"
      >
        <svg
          class="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>

      <!-- Botão LEFT -->
      <button
        @touchstart.prevent="() => handleDirection('LEFT')"
        @mousedown.prevent="() => handleDirection('LEFT')"
        class="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-slate-800/80 hover:bg-slate-700/80 active:bg-slate-600/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border-2 border-slate-600/50 transition-all active:scale-95"
        aria-label="Mover para esquerda"
      >
        <svg
          class="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <!-- Centro (opcional - pode adicionar ícone ou deixar vazio) -->
      <div
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900/40 rounded-full border border-slate-600/30"
      ></div>

      <!-- Botão RIGHT -->
      <button
        @touchstart.prevent="() => handleDirection('RIGHT')"
        @mousedown.prevent="() => handleDirection('RIGHT')"
        class="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 bg-slate-800/80 hover:bg-slate-700/80 active:bg-slate-600/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border-2 border-slate-600/50 transition-all active:scale-95"
        aria-label="Mover para direita"
      >
        <svg
          class="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      <!-- Botão DOWN -->
      <button
        @touchstart.prevent="() => handleDirection('DOWN')"
        @mousedown.prevent="() => handleDirection('DOWN')"
        class="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 bg-slate-800/80 hover:bg-slate-700/80 active:bg-slate-600/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg border-2 border-slate-600/50 transition-all active:scale-95"
        aria-label="Mover para baixo"
      >
        <svg
          class="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="3"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Direction } from '../types/game'

interface Props {
  isTouchDevice: boolean
}

interface Emits {
  (e: 'changeDirection', direction: Direction): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const handleDirection = (direction: Direction) => {
  emit('changeDirection', direction)
}
</script>

<style scoped>
/* Adicionar vibração tátil se disponível */
button:active {
  animation: buttonPress 0.1s ease-in-out;
}

@keyframes buttonPress {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(1);
  }
}

/* Garantir que os botões não interfiram com o scroll */
button {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
</style>
