<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
    <div class="text-center space-y-8 p-8 bg-slate-800/50 backdrop-blur-sm rounded-3xl shadow-2xl border border-slate-700/50 max-w-md w-full mx-4">
      <h1 class="text-6xl font-bold bg-gradient-to-r from-snake-light to-snake-primary bg-clip-text text-transparent">
        🐍 Cobrinha
      </h1>

      <div class="space-y-4">
        <div class="text-slate-400 text-sm">
          High Score
        </div>
        <div class="text-4xl font-bold text-snake-primary">
          {{ highScore }}
        </div>
      </div>

      <div class="space-y-4">
        <div class="text-slate-300 text-sm font-medium">
          Selecione o Nível
        </div>
        <div class="grid grid-cols-5 gap-2">
          <button
            v-for="lvl in 5"
            :key="lvl"
            @click="selectedLevel = lvl"
            :class="[
              'py-3 px-4 rounded-xl font-semibold transition-all duration-200',
              selectedLevel === lvl
                ? 'bg-snake-primary text-white shadow-lg shadow-snake-primary/50 scale-110'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:scale-105'
            ]"
          >
            {{ lvl }}
          </button>
        </div>
        <div class="text-xs text-slate-400 mt-2">
          Níveis mais altos = mais rápido + obstáculos
        </div>
      </div>

      <button
        @click="$emit('start-game', selectedLevel)"
        class="w-full py-4 px-8 bg-gradient-to-r from-snake-primary to-snake-dark text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-snake-primary/50 transition-all duration-200 hover:scale-105"
      >
        Iniciar Jogo
      </button>

      <div class="text-sm text-slate-400 space-y-1 pt-4 border-t border-slate-700">
        <div>Use as setas ← ↑ → ↓ para controlar</div>
        <div>Pressione ESC ou ESPAÇO para pausar</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  highScore: number
}>()

defineEmits<{
  'start-game': [level: number]
}>()

const selectedLevel = ref(1)
</script>
