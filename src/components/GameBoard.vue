<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
    <div class="relative">
      <div
        :style="{
          width: `${gridWidth}px`,
          height: `${gridHeight}px`,
        }"
        class="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700/50 overflow-hidden"
      >
        <!-- Obstáculos -->
        <div
          v-for="(obstacle, index) in obstacles"
          :key="`obstacle-${index}`"
          :style="{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            left: `${obstacle.x * cellSize}px`,
            top: `${obstacle.y * cellSize}px`,
          }"
          class="absolute bg-obstacle rounded-sm"
        />

        <!-- Comida -->
        <div
          v-if="food"
          :style="{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            left: `${food.x * cellSize}px`,
            top: `${food.y * cellSize}px`,
          }"
          class="absolute bg-food rounded-full animate-pulse-slow shadow-lg shadow-food/50"
        />

        <!-- Cobrinha -->
        <div
          v-for="(segment, index) in snake"
          :key="`snake-${index}`"
          :style="{
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            left: `${segment.x * cellSize}px`,
            top: `${segment.y * cellSize}px`,
          }"
          :class="[
            'absolute transition-all duration-75',
            index === 0
              ? 'bg-snake-primary rounded-md shadow-lg shadow-snake-primary/50 z-10'
              : 'bg-snake-dark rounded-sm'
          ]"
        >
          <!-- Olhos da cobra (apenas na cabeça) -->
          <div v-if="index === 0" class="relative w-full h-full">
            <div
              v-if="direction === 'RIGHT'"
              class="absolute right-1 top-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'RIGHT'"
              class="absolute right-1 bottom-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'LEFT'"
              class="absolute left-1 top-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'LEFT'"
              class="absolute left-1 bottom-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'UP'"
              class="absolute left-1 top-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'UP'"
              class="absolute right-1 top-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'DOWN'"
              class="absolute left-1 bottom-1 w-1.5 h-1.5 bg-white rounded-full"
            />
            <div
              v-if="direction === 'DOWN'"
              class="absolute right-1 bottom-1 w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </div>

        <!-- Overlay de Pausa -->
        <div
          v-if="isPaused"
          class="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div class="text-center space-y-4">
            <div class="text-6xl">⏸️</div>
            <div class="text-white text-2xl font-bold">Pausado</div>
            <div class="text-slate-300 text-sm">Pressione ESC ou ESPAÇO para continuar</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Position, Direction, Obstacle } from '../types/game'
import { DEFAULT_CONFIG } from '../types/game'

defineProps<{
  snake: Position[]
  food: Position | null
  obstacles: Obstacle[]
  direction: Direction
  isPaused: boolean
}>()

const cellSize = DEFAULT_CONFIG.cellSize
const gridWidth = computed(() => DEFAULT_CONFIG.gridSize * cellSize)
const gridHeight = computed(() => DEFAULT_CONFIG.gridSize * cellSize)
</script>
