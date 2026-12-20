<script setup>
const localePath = useLocalePath()
const { t, locale } = useI18n()
// The studio shot carries the logo, so each language has its own.
const heroImage = computed(() => (locale.value === 'bn' ? '/images/portait_bengali.jpeg' : '/images/hero.jpeg'))
const root = ref(null)
useReveal(root)
useHead({ title: () => `OTHOBA | ${t('home.title')}` })
const { data: products } = await useFetch('/api/products')
const { data: catalog } = await useFetch('/api/customizer/options')
const featured = computed(() => products.value.filter((p) => p.collection === 'green-room').slice(0, 4))
// The smooth scroller, when it is running, has to do the jump itself.
async function watchFilms() {
  const { ScrollSmoother } = await import('gsap/ScrollSmoother')
  const films = root.value.querySelector('.showcase')
  const smoother = ScrollSmoother.get()
  if (smoother) smoother.scrollTo(films, true)
  else films.scrollIntoView()
}
</script>

<template>
  <div ref="root">
    <section class="hero" data-hero data-tone="dark">
      <div class="hero-band">
        <NuxtImg :key="heroImage" :src="heroImage" :alt="$t('home.heroImageAlt')" width="2688" height="1512" sizes="sm:200vw md:100vw" preload loading="eager" fetchpriority="high" />
      </div>
      <div class="words">
        <p class="eyebrow" data-reveal>{{ $t('home.eyebrow') }}</p>
        <h1 data-reveal><BrandText :text="$t('home.title')" tone="dark" /></h1>
        <p data-reveal><BrandText :text="$t('home.lead')" tone="dark" /></p>
        <div class="ctas" data-reveal>
          <NuxtLink class="btn btn--highlight" :to="localePath('/gallery')">{{ $t('home.design') }}</NuxtLink>
          <NuxtLink class="btn btn--on-brand" :to="localePath('/collections')">{{ $t('home.explore') }}</NuxtLink>
          <button class="watch" @click="watchFilms">{{ $t('home.watch') }}</button>
        </div>
      </div>
    </section>

    <MotifMarquee :motifs="catalog.motifs" />

    <section class="showcase" data-tone="dark">
      <VideoReels :names="['reel-1', 'reel-2', 'reel-3']" />
    </section>

    <section class="ways">
      <SectionHeading class="centred" :title="$t('home.ways')" />
      <div class="paths">
        <NuxtLink :to="localePath('/collections')">
          <div class="frame" data-wipe data-drape><NuxtImg src="/images/sarees/pair-1.jpg" alt="" width="800" height="1000" fit="cover" sizes="sm:100vw md:50vw" loading="lazy" /></div>
          <p class="eyebrow">{{ $t('nav.collections') }}</p>
          <h3>{{ $t('home.pathCollectionsTitle') }}</h3>
          <p>{{ $t('home.pathCollections') }}</p>
          <span class="more">{{ $t('home.pathCollectionsCta') }}</span>
        </NuxtLink>
        <NuxtLink class="design" :to="localePath('/gallery')">
          <div class="frame" data-wipe data-drape><NuxtImg src="/images/portait.jpeg" alt="" width="800" height="1000" fit="cover" sizes="sm:100vw md:50vw" loading="lazy" /></div>
          <p class="eyebrow">{{ $t('nav.gallery') }}</p>
          <h3>{{ $t('home.pathGalleryTitle') }}</h3>
          <p>{{ $t('home.pathGallery') }}</p>
          <span class="btn btn--highlight">{{ $t('home.pathGalleryCta') }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="statement section" data-arch>
      <p class="eyebrow">{{ $t('home.craftEyebrow') }}</p>
      <h2>{{ $t('home.craftTitle') }}</h2>
      <ScrollWords :key="$t('home.craftBody')" :text="$t('home.craftBody')" />
      <NuxtLink class="btn" :to="localePath('/craft')">{{ $t('home.craftCta') }}</NuxtLink>
    </section>

    <section class="container section">
      <SectionHeading :eyebrow="$t('home.featuredEyebrow')" :title="$t('home.featured')" :lead="$t('home.featuredLead')" />
      <div class="grid-cards"><ProductCard v-for="p in featured" :key="p.slug" :product="p" /></div>
      <p class="all"><NuxtLink class="btn btn--secondary" :to="localePath('/collections')">{{ $t('home.allSarees') }}</NuxtLink></p>
    </section>

    <section class="final section">
      <p class="eyebrow" data-reveal>{{ $t('home.finalEyebrow') }}</p>
      <h2 data-reveal>{{ $t('home.finalTitle') }}</h2>
      <p data-reveal>{{ $t('home.finalBody') }}</p>
      <NuxtLink class="btn" :to="localePath('/collections')" data-reveal>{{ $t('home.finalCta') }}</NuxtLink>
    </section>
  </div>
</template>

<style scoped>
/* A narrow strip of the studio, shading into the dark ground that carries the title. */
.hero { background: var(--color-surface-dark); color: var(--color-text-on-brand); text-align: center; }
.hero-band { position: relative; height: calc(clamp(320px, 40vw, 70svh) + var(--header-height)); }
.hero-band img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 52%; }
/* The Bangla shot hangs its logo higher, so less is cut from its top. */
.hero-band img:lang(bn) { object-position: 50% 35%; }
.hero-band::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, var(--color-surface-dark), transparent 14%, transparent 55%, color-mix(in srgb, var(--color-surface-dark) 70%, transparent) 80%, var(--color-surface-dark)); }
.words { position: relative; margin-top: calc(-1 * var(--space-12)); padding: 0 var(--gutter) var(--space-16); }
.words p { margin-inline: auto; }
h1 { font-size: var(--text-3xl); color: var(--color-text-on-brand); }
.eyebrow { color: var(--color-zari-soft); }
.ctas { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: var(--space-4); margin-top: var(--space-8); }
.watch { min-height: 44px; padding: 0; border: 0; background: none; color: var(--color-zari-soft); font-size: var(--text-sm); text-decoration: underline; text-underline-offset: 4px; }
/* The green-room reels, edge to edge as on the first release. Phones show only the first. */
.showcase { height: calc(100svh - var(--header-height)); min-height: 420px; background: var(--color-surface-brand); }
.showcase :deep(.reels--many .track) { display: grid; grid-template-rows: 100%; gap: 0; overflow: hidden; }
.showcase :deep(.reels--many video) { width: 100%; height: 100%; min-height: 0; aspect-ratio: auto; }
.showcase :deep(.reels--many video:not(:first-child)) { display: none; }
.showcase :deep(.reels--many .toggle) { position: absolute; right: var(--gutter); bottom: var(--space-4); margin: 0; }
.ways { padding: var(--section-y) var(--gutter) 0; }
.centred { text-align: center; }
.paths { display: grid; gap: var(--space-12) var(--gutter); }
.paths a { padding: var(--space-4); border: 1px solid transparent; text-decoration: none; color: var(--color-text); }
/* Designing your own is the card to notice: plum ground, gold edge and a filled button. */
.paths a.design { background: var(--color-surface-brand); border-color: var(--color-zari); box-shadow: var(--shadow-float); color: var(--color-text-on-brand); }
.paths .design h3 { color: var(--color-text-on-brand); }
.paths .design .eyebrow { color: var(--color-zari-soft); }
.paths .eyebrow { color: var(--color-zari-text); }
.frame { overflow: hidden; margin-bottom: var(--space-4); }
.paths img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.more { display: inline-block; font-size: var(--text-sm); color: var(--color-link); text-decoration: underline; text-underline-offset: 4px; }
/* Jamdani flower tiles on a pale ground, edged above and below by a thin woven strap. */
.statement, .final { --strap: 40px; position: relative; }
.statement { isolation: isolate; margin-top: var(--section-y); padding-inline: var(--gutter); background: var(--color-zari-soft); text-align: center; }
.statement::before { content: ''; position: absolute; inset: 0; z-index: -1; background: url('/images/pattern-flower.png') center top / 144px; opacity: 0.22; }
.statement::after, .final::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: url('/images/pattern-border.png') top / auto var(--strap) repeat-x, url('/images/pattern-border.png') bottom / auto var(--strap) repeat-x; }
.statement .eyebrow { max-width: none; color: var(--color-brand); }
.statement :deep(.words-scroll) { margin-block: var(--space-8) var(--space-12); }
.all { max-width: none; margin-top: var(--space-12); text-align: center; }
.final { padding-inline: var(--gutter); background: var(--color-surface); text-align: center; }
.final p { margin-inline: auto; }
/* The footer's flower, tiled faintly over the whole section. */
.final { isolation: isolate; }
.final::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--color-zari); mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-7 -7 21 21'%3E%3Cpath d='M3 0h1v2H3zM3 5h1v2H3zM0 3h2v1H0zM5 3h2v1H5zM3 3h1v1H3zM1 1h1v1H1zM5 1h1v1H5zM1 5h1v1H1zM5 5h1v1H5zM2 2h1v1H2zM4 2h1v1H4zM2 4h1v1H2zM4 4h1v1H4z'/%3E%3C/svg%3E") center top / 72px; opacity: 0.22; }
.final .eyebrow { color: var(--color-zari-text); }
@media (min-width: 1024px) {
  .paths { grid-template-columns: 1fr 1fr; }
  .showcase :deep(.reels--many .track) { grid-template-columns: repeat(3, 1fr); }
  .showcase :deep(.reels--many video:not(:first-child)) { display: block; }
}
</style>
