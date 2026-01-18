import { ref, onMounted } from 'vue'
import type { Direction } from '../types/game'

interface SwipeConfig {
  minDistance: number // Distância mínima em pixels para considerar um swipe
  maxTime: number // Tempo máximo em ms para considerar um swipe rápido
}

interface TouchPoint {
  x: number
  y: number
  time: number
}

const DEFAULT_CONFIG: SwipeConfig = {
  minDistance: 30, // 30px mínimo
  maxTime: 500, // 500ms máximo
}

export function useTouchControls(
  onDirectionChange: (direction: Direction) => void,
  config: SwipeConfig = DEFAULT_CONFIG
) {
  const touchStart = ref<TouchPoint | null>(null)
  const isTouchDevice = ref(false)

  const detectSwipeDirection = (start: TouchPoint, end: TouchPoint): Direction | null => {
    const deltaX = end.x - start.x
    const deltaY = end.y - start.y
    const deltaTime = end.time - start.time

    // Verificar se o swipe foi rápido o suficiente
    if (deltaTime > config.maxTime) {
      return null
    }

    // Calcular a distância total do swipe
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

    // Verificar se o swipe foi longo o suficiente
    if (distance < config.minDistance) {
      return null
    }

    // Determinar a direção baseada no ângulo predominante
    const absX = Math.abs(deltaX)
    const absY = Math.abs(deltaY)

    if (absX > absY) {
      // Movimento horizontal
      return deltaX > 0 ? 'RIGHT' : 'LEFT'
    } else {
      // Movimento vertical
      return deltaY > 0 ? 'DOWN' : 'UP'
    }
  }

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0]
    touchStart.value = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    }
  }

  const handleTouchEnd = (event: TouchEvent) => {
    if (!touchStart.value) return

    const touch = event.changedTouches[0]
    const touchEnd: TouchPoint = {
      x: touch.clientX,
      y: touch.clientY,
      time: Date.now(),
    }

    const direction = detectSwipeDirection(touchStart.value, touchEnd)

    if (direction !== null) {
      onDirectionChange(direction)
      // Prevenir o comportamento padrão do navegador (como scroll)
      event.preventDefault()
    }

    touchStart.value = null
  }

  const handleTouchMove = (event: TouchEvent) => {
    // Prevenir scroll durante o jogo
    if (touchStart.value) {
      event.preventDefault()
    }
  }

  const setupTouchListeners = (element: HTMLElement) => {
    element.addEventListener('touchstart', handleTouchStart, { passive: false })
    element.addEventListener('touchend', handleTouchEnd, { passive: false })
    element.addEventListener('touchmove', handleTouchMove, { passive: false })
  }

  const removeTouchListeners = (element: HTMLElement) => {
    element.removeEventListener('touchstart', handleTouchStart)
    element.removeEventListener('touchend', handleTouchEnd)
    element.removeEventListener('touchmove', handleTouchMove)
  }

  // Detectar se é um dispositivo touch
  onMounted(() => {
    isTouchDevice.value = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  })

  return {
    isTouchDevice,
    setupTouchListeners,
    removeTouchListeners,
  }
}
