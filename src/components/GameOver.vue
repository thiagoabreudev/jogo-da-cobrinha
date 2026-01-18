<template>
  <div class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
    <div class="bg-gradient-to-br from-slate-800 to-slate-900 p-10 rounded-3xl shadow-2xl border border-slate-700 max-w-md w-full mx-4 text-center space-y-6 animate-in fade-in zoom-in duration-300">
      <div class="text-6xl mb-4">😵</div>

      <h2 class="text-4xl font-bold text-white">
        Game Over!
      </h2>

      <div class="space-y-3 py-4">
        <div class="text-slate-400 text-sm uppercase tracking-wide">
          Pontuação Final
        </div>
        <div class="text-5xl font-bold text-snake-primary">
          {{ score }}
        </div>

        <div v-if="isNewHighScore" class="text-food font-semibold text-lg animate-pulse">
          🎉 Novo Recorde! 🎉
        </div>
        <div v-else class="text-slate-400 text-sm">
          Recorde: {{ highScore }}
        </div>
      </div>

      <div class="flex flex-col space-y-3 pt-4">
        <button
          @click="$emit('play-again')"
          class="w-full py-4 px-8 bg-gradient-to-r from-snake-primary to-snake-dark text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-snake-primary/50 transition-all duration-200 hover:scale-105"
        >
          Jogar Novamente
        </button>

        <button
          @click="$emit('back-to-menu')"
          class="w-full py-3 px-8 bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl transition-all duration-200"
        >
          Voltar ao Menu
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  score: number
  highScore: number
  isNewHighScore: boolean
}>()

defineEmits<{
  'play-again': []
  'back-to-menu': []
}>()
</script>
