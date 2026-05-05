<script setup lang="ts">
const props = defineProps<{
  label: string
  size?: number
  className?: string
}>()

const createFallbackText = (label: string): string => {
  const initials = label
    .split(/[\s/.-]+/)
    .filter(Boolean)
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return initials || label.slice(0, 2).toUpperCase()
}
</script>

<template>
  <span
    :class="['text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/70', props.className]"
  >
    {{ createFallbackText(props.label) }}
  </span>
</template>
