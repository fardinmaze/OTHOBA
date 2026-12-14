<script setup>
const localePath = useLocalePath()
const { l } = useL()
const { t } = useI18n()
const root = ref(null)
useReveal(root)
useHead({ title: () => `OTHOBA | ${t('home.title')}` })
const { data: products } = await useFetch('/api/products')
const { data: catalog } = await useFetch('/api/customizer/options')
const featured = computed(() => products.value.filter((p) => p.collection === 'green-room').slice(0, 4))
const thumb = (svg) => svg.replaceAll('PAINT2', 'var(--color-zari)').replaceAll('PAINT', 'var(--color-brand)')
</script>

<template>
  <div ref="root">
    <section class="hero">
      <HeroReels />
      <div class="words">
        <p class="eyebrow" data-reveal>{{ $t('home.eyebrow') }}</p>
        <h1 data-reveal>{{ $t('home.title') }}</h1>
        <p data-reveal>{{ $t('home.lead') }}</p>
        <div class="ctas" data-reveal>
          <NuxtLink class="btn btn--on-brand" :to="localePath('/collections')">{{ $t('home.explore') }}</NuxtLink>
          <NuxtLink class="btn btn--on-brand" :to="localePath('/gallery')">{{ $t('home.design') }}</NuxtLink>
        </div>
      </div>
    </section>

    <section class="paths">
      <NuxtLink :to="localePath('/collections')">
        <NuxtImg src="/images/sarees/pair-1.jpg" alt="" width="800" height="1000" fit="cover" sizes="sm:100vw md:50vw" loading="lazy" />
        <h2>{{ $t('nav.collections') }}</h2>
        <p>{{ $t('home.pathCollections') }}</p>
      </NuxtLink>
      <NuxtLink :to="localePath('/gallery')">
        <NuxtImg src="/images/sarees/olive-still.jpg" alt="" width="800" height="1000" fit="cover" sizes="sm:100vw md:50vw" loading="lazy" />
        <h2>{{ $t('nav.gallery') }}</h2>
        <p>{{ $t('home.pathGallery') }}</p>
      </NuxtLink>
    </section>

    <section class="container section">
      <SectionHeading :eyebrow="$t('home.featuredEyebrow')" :title="$t('home.featured')" />
      <div class="grid-cards"><ProductCard v-for="p in featured" :key="p.slug" :product="p" /></div>
    </section>

    <UiDivider />

    <section class="container section">
      <SectionHeading :title="$t('home.motifs')" :lead="$t('home.motifsLead')" />
      <ul class="motifs">
        <li v-for="m in catalog.motifs" :key="m.code">
          <svg viewBox="0 0 40 40" aria-hidden="true" v-html="thumb(m.svg)" />
          <p>{{ m.name.en }}</p>
          <p class="muted" lang="bn">{{ m.name.bn }}</p>
          <p class="muted">{{ l(m.note) }}</p>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.hero { position: relative; display: flex; align-items: flex-end; margin-top: var(--header-height); min-height: calc(100svh - var(--header-height)); background: var(--color-surface-brand); color: var(--color-text-on-brand); }
.words { position: relative; z-index: 1; width: 100%; padding: var(--space-32) var(--gutter) var(--space-24); background: linear-gradient(transparent, color-mix(in srgb, var(--color-surface-dark) 80%, transparent) 40%); pointer-events: none; }
.words a { pointer-events: auto; }
h1 { font-size: var(--text-hero); color: var(--color-text-on-brand); }
.eyebrow { color: var(--color-zari-soft); }
.ctas { display: flex; flex-wrap: wrap; gap: var(--space-4); margin-top: var(--space-8); }
.paths { display: grid; gap: var(--gutter); padding: var(--section-y) var(--gutter) 0; }
.paths a { text-decoration: none; color: var(--color-text); }
.paths img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; margin-bottom: var(--space-4); }
.motifs { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--gutter); }
.motifs svg { width: 72px; height: 72px; }
.motifs p { margin: 0; font-size: var(--text-sm); }
@media (min-width: 1024px) {
  .paths { grid-template-columns: 1fr 1fr; }
}
</style>
