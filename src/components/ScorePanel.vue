<template>
  <div class="flex items-center justify-between px-6 py-4 bg-slate-800/80 backdrop-blur-sm border-b border-slate-700">
    <div class="flex items-center space-x-6">
      <div class="text-center">
        <div class="text-xs text-slate-400 uppercase tracking-wide">Score</div>
        <div class="text-2xl font-bold text-white">{{ score }}</div>
      </div>

      <div class="text-center">
        <div class="text-xs text-slate-400 uppercase tracking-wide">High Score</div>
        <div class="text-2xl font-bold text-snake-primary">{{ highScore }}</div>
      </div>

      <div class="text-center">
        <div class="text-xs text-slate-400 uppercase tracking-wide">Nível</div>
        <div class="text-2xl font-bold text-food">{{ level }}</div>
      </div>
    </div>

    <div class="flex items-center space-x-3">
      <button
        @click="$emit('toggle-pause')"
        class="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors duration-200 font-medium"
      >
        {{ isPaused ? '▶️ Continuar' : '⏸️ Pausar' }}
      </button>

      <button
        @click="$emit('quit-game')"
        class="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200 font-medium"
      >
        Sair
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  score: number
  highScore: number
  level: number
  isPaused: boolean
}>()

defineEmits<{
  'toggle-pause': []
  'quit-game': []
}>()
</script>
