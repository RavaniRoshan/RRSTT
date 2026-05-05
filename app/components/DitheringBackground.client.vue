<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

const colorMode = useColorMode()

const bgColors = {
  light: { r: 248, g: 248, b: 248 },
  dark: { r: 15, g: 24, b: 43 }
}

const primaryColor = { r: 100, g: 104, b: 240 }

const colorBack = computed(() => bgColors[colorMode.value])
const colorFront = computed(() => primaryColor)

const canvasRef = ref<HTMLCanvasElement>()
let animationFrameId: number
let time = 0

const draw = () => {
  const canvas = canvasRef.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const width = canvas.width
  const height = canvas.height
  const back = colorBack.value
  const front = colorFront.value

  // Create ImageData
  const imageData = ctx.createImageData(width, height)
  const data = imageData.data

  // Simple animated dithering pattern (4x4 Bayer matrix inspired)
  const pattern = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5]
  ]

  const speed = 0.005
  const scale = 0.6
  const timeOffset = time * speed

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pxIdx = (y * width + x) * 4

      // Scale coordinates
      const sx = Math.floor(x * scale)
      const sy = Math.floor(y * scale)

      // Get pattern value with animation
      const pSize = 4
      const pVal = pattern[sy % pSize][sx % pSize] / 16
      const anim = Math.sin(timeOffset + (sx + sy) * 0.01) * 0.5 + 0.5
      const threshold = (pVal + anim * 0.2) % 1

      // Simple threshold for dithering
      const useFront = threshold > 0.5

      const color = useFront ? front : back
      data[pxIdx] = color.r
      data[pxIdx + 1] = color.g
      data[pxIdx + 2] = color.b
      data[pxIdx + 3] = 255
    }
  }

  ctx.putImageData(imageData, 0, 0)
  time += 1
  animationFrameId = requestAnimationFrame(draw)
}

onMounted(() => {
  const canvas = canvasRef.value
  if (!canvas) return

  // Set canvas size
  const resize = () => {
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
  }
  resize()
  window.addEventListener('resize', resize)

  draw()

  onUnmounted(() => {
    cancelAnimationFrame(animationFrameId)
    window.removeEventListener('resize', resize)
  })
})

// Redraw when theme changes
watch(colorMode, () => {
  // draw will automatically use new colors on next frame
})
</script>

<template>
  <canvas
    ref="canvasRef"
    class="absolute inset-0 w-full h-full pointer-events-none"
  />
</template>
