<script setup>
const localePath = useLocalePath()
const { l } = useL()
const { t } = useI18n()
const root = ref(null)
useReveal(root)
useHead({ title: () => `${t('nav.collections')} | OTHOBA` })
const { data: collections } = await useFetch('/api/collections')
</script>

<template>
  <div ref="root" class="container page-top section">
    <SectionHeading as="h1" :eyebrow="$t('collections.eyebrow')" :title="$t('collections.title')" :lead="$t('collections.lead')" />
    <div class="list">
      <NuxtLink v-for="c in collections" :key="c.slug" :to="localePath(`/collections/${c.slug}`)">
        <NuxtImg :src="c.hero" :alt="l(c.title)" width="900" height="600" fit="cover" sizes="sm:100vw md:50vw" data-wipe />
        <h2>{{ l(c.title) }}</h2>
        <p>{{ l(c.story) }}</p>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.list { display: grid; gap: var(--space-12) var(--gutter); }
a { text-decoration: none; color: var(--color-text); }
img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; margin-bottom: var(--space-4); }
@media (min-width: 1024px) { .list { grid-template-columns: 1fr 1fr; } }
</style>
