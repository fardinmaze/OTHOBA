<script setup>
const { l } = useL()
const { t } = useI18n()
useHead({ title: () => `${t('nav.craft')} | OTHOBA` })
const { data: catalog } = await useFetch('/api/customizer/options')
const root = ref(null)
useReveal(root)
const thumb = (svg) => svg.replaceAll('PAINT', 'var(--color-brand)')
</script>

<template>
  <div ref="root" class="container page-top section">
    <SectionHeading as="h1" :eyebrow="$t('craft.eyebrow')" :title="$t('craft.title')" :lead="$t('craft.lead')" />
    <ScrollWords :key="$t('craft.body')" :text="$t('craft.body')" />
    <div class="frame" data-wipe data-drape><NuxtImg src="/images/sarees/olive-still.jpg" :alt="$t('craft.imageAlt')" width="1200" height="800" fit="cover" sizes="sm:100vw lg:1440px" /></div>
    <section v-for="part in ['art', 'hands']" :key="part" class="part">
      <h2 data-reveal>{{ $t(`craft.${part}.title`) }}</h2>
      <p data-reveal>{{ $t(`craft.${part}.body`) }}</p>
    </section>
    <UiDivider />
    <SectionHeading :title="$t('craft.glossary')" />
    <dl>
      <div v-for="m in catalog.motifs" :key="m.code" data-reveal>
        <svg viewBox="0 0 40 40" aria-hidden="true" v-html="thumb(m.svg)" />
        <dt>{{ m.name.en }} <span lang="bn">{{ m.name.bn }}</span></dt>
        <dd>{{ l(m.note) }}</dd>
      </div>
    </dl>
  </div>
</template>

<style scoped>
img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; }
.frame { overflow: hidden; margin-block: var(--space-12); }
.part { max-width: var(--container-text); margin: 0 auto var(--space-16); }
dl { max-width: var(--container-text); margin: var(--space-12) auto; }
dl > div { display: grid; grid-template-columns: 56px 1fr; gap: 0 var(--space-4); padding-block: var(--space-4); border-bottom: var(--rule); }
svg { grid-row: 1 / 3; width: 56px; height: 56px; }
dt { font-family: var(--font-display); font-size: var(--text-xl); }
dd { margin: 0; }
</style>
