<script setup lang="ts">
const items = [
  { label: 'home', to: '/' },
  { label: 'works', to: '/works' },
  { label: 'news', to: '/news' },
  { label: 'resume', to: '/resume' }
]

useHead({
  htmlAttrs: { lang: 'en' }
})

useSeoMeta({
  title: 'Page not found',
  description: 'The page you are looking for does not exist.'
})
</script>

<template>
  <div>
    <div class="fixed top-2 sm:top-4 mx-auto left-1/2 transform -translate-x-1/2 z-10">
      <UNavigationMenu
        :items="items"
        variant="link"
        color="neutral"
        class="bg-muted/80 backdrop-blur-sm rounded-full px-2 sm:px-4 border border-muted/50 shadow-lg shadow-neutral-950/5"
        :ui="{ link: 'px-2 py-1', linkLeadingIcon: 'hidden' }"
      >
        <template #list-trailing>
          <ColorModeButton />
        </template>
      </UNavigationMenu>
    </div>

    <main class="min-h-screen flex items-center justify-center bg-muted pt-16">
      <UPage class="w-full max-w-md">
        <UPageHero
          title="404"
          description="Page not found"
          :ui="{
            container: 'text-center',
            title: 'text-6xl font-bold',
            description: 'text-lg'
          }"
        >
          <template #links>
            <UButton
              to="/"
              label="return home"
              icon="i-lucide-home"
              size="lg"
            />
          </template>
        </UPageHero>
      </UPage>
    </main>

    <UFooter
      class="z-10 bg-default"
      :ui="{ left: 'text-muted text-xs' }"
    >
      <template #left>
        <span>copyright 2026 roshan ravani</span>
      </template>
    </UFooter>
  </div>
</template>
