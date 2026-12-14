<script setup>
const localePath = useLocalePath()
const { l } = useL()
const { t } = useI18n()
const root = ref(null)
useReveal(root)
useHead({ title: () => `${t('nav.gallery')} | OTHOBA` })
const { data: products } = await useFetch('/api/products')
const signatures = computed(() => products.value.slice(0, 6))
</script>

<template>
  <div ref="root" class="container page-top section">
    <SectionHeading as="h1" :eyebrow="$t('gallery.eyebrow')" :title="$t('gallery.title')" :lead="$t('gallery.lead')" />
    <NuxtLink class="btn" :to="localePath('/gallery/design')">{{ $t('gallery.start') }}</NuxtLink>
    <ol class="how">
      <li v-for="n in 3" :key="n"><h3>{{ $t(`gallery.how${n}.title`) }}</h3><p>{{ $t(`gallery.how${n}.body`) }}</p></li>
    </ol>
    <SectionHeading :title="$t('gallery.signature')" :lead="$t('gallery.signatureLead')" />
    <div class="grid-cards">
      <NuxtLink v-for="p in signatures" :key="p.slug" :to="{ path: localePath('/gallery/design'), query: { from: p.slug } }">
        <NuxtImg :src="p.images[0]" :alt="l(p.name)" width="480" height="600" fit="cover" sizes="sm:50vw md:25vw" loading="lazy" />
        <p>{{ l(p.name) }}<span class="use">{{ $t('gallery.useSignature') }}</span></p>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.how { list-style: none; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--gutter); margin-block: var(--section-y); }
.how li { border-top: var(--rule); padding-top: var(--space-4); }
img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.use { display: block; font-size: var(--text-sm); color: var(--color-link); text-decoration: underline; }
</style>
