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
// The smooth scroller, when it is running, has to do the jump itself.
async function watchFilms() {
  const { ScrollSmoother } = await import('gsap/ScrollSmoother')
  const films = root.value.querySelector('.motion')
  const smoother = ScrollSmoother.get()
  if (smoother) smoother.scrollTo(films, true)
  else films.scrollIntoView()
}
const thumb = (svg) => svg.replaceAll('PAINT2', 'var(--color-zari)').replaceAll('PAINT', 'var(--color-brand)')
</script>

<template>
  <div ref="root">
    <section class="hero" data-hero>
      <div class="words">
        <p class="eyebrow" data-reveal>{{ $t('home.eyebrow') }}</p>
        <h1 data-reveal>{{ $t('home.title') }}</h1>
        <p data-reveal>{{ $t('home.lead') }}</p>
        <div class="ctas" data-reveal>
          <NuxtLink class="btn btn--on-brand" :to="localePath('/collections')">{{ $t('home.explore') }}</NuxtLink>
          <NuxtLink class="btn btn--on-brand" :to="localePath('/gallery')">{{ $t('home.design') }}</NuxtLink>
          <button class="watch" @click="watchFilms">{{ $t('home.watch') }}</button>
        </div>
      </div>
      <div class="film"><VideoReels :names="['hero']" /></div>
    </section>

    <MotifMarquee :motifs="catalog.motifs" />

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
        <NuxtLink :to="localePath('/gallery')">
          <div class="frame" data-wipe data-drape><NuxtImg src="/images/sarees/olive-still.jpg" alt="" width="800" height="1000" fit="cover" sizes="sm:100vw md:50vw" loading="lazy" /></div>
          <p class="eyebrow">{{ $t('nav.gallery') }}</p>
          <h3>{{ $t('home.pathGalleryTitle') }}</h3>
          <p>{{ $t('home.pathGallery') }}</p>
          <span class="more">{{ $t('home.pathGalleryCta') }}</span>
        </NuxtLink>
      </div>
    </section>

    <section class="statement section" data-arch>
      <p class="eyebrow">{{ $t('home.craftEyebrow') }}</p>
      <h2>{{ $t('home.craftTitle') }}</h2>
      <ScrollWords :key="$t('home.craftBody')" :text="$t('home.craftBody')" />
      <NuxtLink class="btn btn--on-brand" :to="localePath('/craft')">{{ $t('home.craftCta') }}</NuxtLink>
    </section>

    <section class="how" data-pin>
      <div class="container">
        <SectionHeading :title="$t('gallery.title')" />
        <ol>
          <li v-for="n in 3" :key="n" data-step><h3>{{ $t(`gallery.how${n}.title`) }}</h3><p>{{ $t(`gallery.how${n}.body`) }}</p></li>
        </ol>
      </div>
    </section>

    <section class="motion section">
      <div class="container">
        <SectionHeading :eyebrow="$t('home.reelsEyebrow')" :title="$t('home.reels')" />
        <VideoReels :names="['reel-1', 'reel-2', 'reel-3']" />
      </div>
    </section>

    <section class="container section">
      <SectionHeading :eyebrow="$t('home.featuredEyebrow')" :title="$t('home.featured')" :lead="$t('home.featuredLead')" />
      <div class="grid-cards"><ProductCard v-for="p in featured" :key="p.slug" :product="p" /></div>
      <p class="all"><NuxtLink class="btn btn--secondary" :to="localePath('/collections')">{{ $t('home.allSarees') }}</NuxtLink></p>
    </section>

    <UiDivider />

    <section class="container section">
      <SectionHeading :eyebrow="$t('home.motifsEyebrow')" :title="$t('home.motifs')" :lead="$t('home.motifsLead')" />
      <ul class="motifs">
        <li v-for="m in catalog.motifs" :key="m.code">
          <svg viewBox="0 0 40 40" aria-hidden="true" v-html="thumb(m.svg)" />
          <p>{{ m.name.en }}</p>
          <p class="muted" lang="bn">{{ m.name.bn }}</p>
          <p class="muted">{{ l(m.note) }}</p>
        </li>
      </ul>
      <p class="all"><NuxtLink class="btn btn--secondary" :to="localePath('/craft')">{{ $t('home.motifsCta') }}</NuxtLink></p>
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
/* Phones: the film first, the words below it, so neither covers the other. */
.hero { display: grid; padding-top: var(--header-height); background: var(--color-surface-brand); color: var(--color-text-on-brand); }
.film { order: -1; height: 68svh; min-height: 420px; margin-top: var(--space-3); }
.words { padding: var(--space-12) var(--gutter) var(--space-16); }
h1 { font-size: var(--text-3xl); color: var(--color-text-on-brand); }
.eyebrow { color: var(--color-zari-soft); }
.ctas { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-4); margin-top: var(--space-8); }
.watch { min-height: 44px; padding: 0; border: 0; background: none; color: var(--color-zari-soft); font-size: var(--text-sm); text-decoration: underline; text-underline-offset: 4px; }
.ways { padding: var(--section-y) var(--gutter) 0; }
.centred { text-align: center; }
.paths { display: grid; gap: var(--space-12) var(--gutter); }
.paths a { text-decoration: none; color: var(--color-text); }
.paths .eyebrow { color: var(--color-zari-text); }
.frame { overflow: hidden; margin-bottom: var(--space-4); }
.paths img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.more { display: inline-block; font-size: var(--text-sm); color: var(--color-link); text-decoration: underline; text-underline-offset: 4px; }
.statement { margin-top: var(--section-y); padding-inline: var(--gutter); background: var(--color-surface-brand); color: var(--color-text-on-brand); text-align: center; }
.statement h2 { color: var(--color-text-on-brand); }
.statement .eyebrow { max-width: none; }
.statement :deep(.words-scroll) { margin-block: var(--space-8) var(--space-12); }
.how { display: flex; align-items: center; min-height: 100vh; padding-block: var(--section-y); }
.how > .container { width: 100%; }
.how ol { list-style: none; padding: 0; margin: 0; }
.how li { border-top: var(--rule); padding-block: var(--space-4); }
.how li h3 { font-size: var(--text-2xl); }
.motion { background: var(--color-surface-dark); color: var(--color-text-on-brand); }
.motion :deep(h2) { color: var(--color-text-on-brand); }
.motion :deep(.eyebrow) { color: var(--color-zari-soft); }
.all { max-width: none; margin-top: var(--space-12); text-align: center; }
.motifs { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: var(--gutter); }
.motifs svg { width: 72px; height: 72px; }
.motifs p { margin: 0; font-size: var(--text-sm); }
.final { padding-inline: var(--gutter); background: var(--color-surface); text-align: center; }
.final p { margin-inline: auto; }
.final .eyebrow { color: var(--color-zari-text); }
@media (min-width: 1024px) {
  .paths { grid-template-columns: 1fr 1fr; }
  /* The film is vertical, so it stands beside the words and is never cropped. */
  .hero { grid-template-columns: 1fr auto; align-items: center; gap: var(--gutter); min-height: 100svh; padding-inline: var(--gutter); }
  .words { padding: var(--space-12) 0; }
  .film { order: 0; height: calc(100svh - var(--header-height) - var(--space-12)); aspect-ratio: 9 / 16; margin: var(--space-6) 0; padding: var(--space-2); border: 1px solid var(--color-zari); }
  .how { padding-top: var(--header-height); }
}
</style>
