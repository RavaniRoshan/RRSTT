<script setup lang="ts">
const projectTags = ['all', 'product', 'ai', 'oss', 'research'] as const

const { data: page } = await useAsyncData('works-index', () => {
  return queryCollection('index').first()
})

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Works page not found',
    fatal: true
  })
}

const activeTag = ref<string>('all')

const filteredProjects = computed(() => {
  const projects = page.value?.projects
  if (!projects) return []
  return activeTag.value === 'all'
    ? projects
    : projects.filter((p: any) => p.tags?.includes(activeTag.value))
})

useSeoMeta({
  title: 'Works',
  description: 'Featured projects and certifications.'
})
</script>

<template>
  <div class="max-w-4xl mx-auto px-6 py-10">
    <UPageHero
      title="works"
      description="Selected projects and certifications."
      :ui="{
        title: 'text-2xl sm:text-3xl text-left',
        description: 'text-left mt-2'
      }"
    />

    <section class="mb-12">
      <div class="mb-6 flex flex-wrap gap-2">
        <button
          v-for="tag in projectTags"
          :key="tag"
          :class="[
            'rounded-full px-4 py-2 text-xs transition-colors',
            activeTag === tag
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-foreground hover:bg-muted/80'
          ]"
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>

      <div class="grid grid-cols-1 gap-4">
        <UCard
          v-for="project in filteredProjects"
          :key="project.title"
          class="border-border"
          :class="{ 'border-primary/40': project.featured }"
        >
          <template #header>
            <div class="flex items-start justify-between">
              <div>
                <h3 class="text-lg font-semibold text-foreground">
                  {{ project.title }}
                </h3>
                <p class="text-sm text-muted-foreground mt-1">
                  {{ project.period }}
                </p>
              </div>
            </div>
          </template>

          <p class="text-foreground/80 mb-4">
            {{ project.description }}
          </p>

          <div
            v-if="project.highlights?.length"
            class="mb-4"
          >
            <h4 class="text-sm font-medium text-foreground mb-2">
              highlights
            </h4>
            <ul class="space-y-1 text-sm text-foreground/70">
              <li
                v-for="highlight in project.highlights"
                :key="highlight"
                class="flex items-start gap-2"
              >
                <span class="text-primary mt-1">→</span>
                <span>{{ highlight }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-wrap gap-2">
            <UButton
              :href="project.href"
              target="_blank"
              label="view project"
              icon="i-lucide-external-link"
              size="sm"
              color="neutral"
              variant="outline"
            />
            <UButton
              v-if="project.secondaryLink"
              :to="project.secondaryLink.href"
              label="read feature note"
              size="sm"
              color="neutral"
              variant="ghost"
            />
          </div>
        </UCard>
      </div>
    </section>

    <section>
      <h2 class="text-2xl font-semibold text-foreground mb-6">
        certifications
      </h2>
      <div class="space-y-4">
        <UCard
          v-for="cert in page?.profile?.certifications || []"
          :key="cert.title"
          class="border-border"
          :class="{ 'border-primary/30': cert.featured }"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-start gap-3 flex-1">
              <div class="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded border border-border bg-muted">
                <span class="text-xs font-medium uppercase">{{ cert.issuer.substring(0, 2) }}</span>
              </div>
              <div>
                <h3 class="font-medium text-foreground">
                  {{ cert.title }}
                </h3>
                <p class="text-sm text-muted-foreground">
                  {{ cert.issuer }} · {{ cert.issued }}
                </p>
                <p
                  v-if="cert.skills?.length"
                  class="text-xs text-foreground/65 mt-1"
                >
                  {{ cert.skills.join(' / ') }}
                </p>
              </div>
            </div>
            <UButton
              v-if="cert.href"
              :href="cert.href"
              target="_blank"
              label="credential"
              icon="i-lucide-award"
              size="sm"
              color="neutral"
              variant="ghost"
            />
          </div>
        </UCard>
      </div>
    </section>

    <p class="mt-8 text-sm italic text-foreground/70">
      More detailed product notes in the <ULink
        to="/news"
        class="no-underline"
      >news section</ULink>.
    </p>
  </div>
</template>
