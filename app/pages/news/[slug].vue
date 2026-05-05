<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data: post } = await useAsyncData(`news-${slug}`, () =>
  queryCollection('news').where('path', '=', `/news/${slug}`).first()
)

if (!post.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'News post not found',
    fatal: true
  })
}

useSeoMeta({
  title: post.value.title,
  description: post.value.summary,
  ogTitle: post.value.title,
  ogDescription: post.value.summary
})
</script>

<template>
  <article class="max-w-3xl mx-auto px-6 py-10">
    <NuxtLink
      to="/news"
      class="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-arrow-left"
      ><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></svg>
      back to news
    </NuxtLink>

    <header
      v-if="post"
      class="mb-10"
    >
      <p class="mb-3 text-xs uppercase tracking-wider text-primary font-medium">
        {{ post.date }}
      </p>
      <h1 class="text-2xl sm:text-3xl font-semibold text-foreground mb-4">
        {{ post.title }}
      </h1>
      <p class="text-foreground/80">
        {{ post.summary }}
      </p>
    </header>

    <div
      v-if="post"
      class="prose prose-sm max-w-none text-foreground/85 mb-12"
    >
      <ContentRenderer :value="post as any">
        <template #empty>
          <p class="text-muted-foreground">
            No content available.
          </p>
        </template>
      </ContentRenderer>
    </div>

    <section
      v-if="post?.hrefs?.length"
      class="border-t border-border pt-8"
    >
      <h2 class="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
        links
      </h2>
      <div class="flex flex-wrap gap-3">
        <UButton
          v-for="link in post.hrefs"
          :key="link.label"
          :href="link.href"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noopener noreferrer' : undefined"
          :label="link.label"
          :icon="link.external ? 'i-lucide-external-link' : undefined"
          size="sm"
          color="neutral"
          variant="outline"
        />
      </div>
    </section>
  </article>
</template>
