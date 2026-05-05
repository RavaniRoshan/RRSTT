<script setup lang="ts">
const { data: posts } = await useAsyncData('news-posts', () =>
  queryCollection('news').order('date', 'DESC').all()
)

const sortedPosts = computed(() => {
  if (!posts.value) return []
  return [...posts.value].sort((a, b) => Number(b.featured) - Number(a.featured))
})

useSeoMeta({
  title: 'News',
  description: 'Product notes and release highlights.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <UPageHero
      title="news"
      description="Notes on what I'm building."
      :ui="{
        title: 'text-2xl sm:text-3xl text-left',
        description: 'text-left mt-2'
      }"
    />

    <div class="space-y-4 mt-8">
      <UCard
        v-for="post in sortedPosts"
        :key="post.path"
        class="border-border transition-all hover:border-primary/60"
      >
        <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div class="flex-1">
            <div class="mb-2 flex flex-wrap items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
              <span>{{ post.date }}</span>
              <UBadge
                v-if="post.featured"
                color="primary"
                size="xs"
                label="featured"
              />
            </div>
            <h2 class="text-lg font-semibold text-foreground">
              {{ post.title }}
            </h2>
            <p class="mt-2 text-sm text-foreground/80">
              {{ post.summary }}
            </p>
          </div>
          <div class="flex-shrink-0">
            <UButton
              :to="post.path"
              label="read note"
              icon="i-lucide-arrow-right"
              size="sm"
              color="neutral"
              variant="ghost"
              trailing
            />
          </div>
        </div>
      </UCard>
    </div>
  </div>
</template>
