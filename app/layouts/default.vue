<script setup lang="ts">
// No props needed; AppHeader defines its own navigation items
</script>

<template>
  <div>
    <UContainer class="sm:border-x border-default pt-10">
      <AppHeader />
      <slot />
      <AppFooter />
    </UContainer>
  </div>
</template>
