<script setup>
const pages = ['care', 'shipping', 'made-to-order', 'contact', 'privacy', 'terms']
definePageMeta({ validate: (route) => ['care', 'shipping', 'made-to-order', 'contact', 'privacy', 'terms'].includes(route.params.info) })
const route = useRoute()
const localePath = useLocalePath()
const { t } = useI18n()
const slug = computed(() => pages.find((p) => p === route.params.info))
useHead({ title: () => `${t(`info.${slug.value}.title`)} | OTHOBA` })
const items = computed(() => ({ care: 4, shipping: 5, 'made-to-order': 5 })[slug.value] ?? 0)
const written = computed(() => !['privacy', 'terms'].includes(slug.value))
</script>

<template>
  <div class="container page-top section narrow">
    <template v-if="written">
      <p class="eyebrow">{{ $t(`info.${slug}.eyebrow`) }}</p>
      <h1>{{ $t(`info.${slug}.heading`) }}</h1>
    </template>
    <h1 v-else>{{ $t(`info.${slug}.title`) }}</h1>
    <p>{{ $t(`info.${slug}.body`) }}</p>

    <ol v-if="items">
      <li v-for="n in items" :key="n">
        <h2>{{ $t(`info.${slug}.items.${n}.title`) }}</h2>
        <p v-if="slug === 'care'">{{ $t(`info.care.items.${n}.body`) }}</p>
        <p v-else-if="slug === 'shipping'" class="muted">{{ $t('info.shipping.pending') }}</p>
      </li>
    </ol>
    <p v-if="slug === 'contact'" class="muted">{{ $t('info.contact.pending') }}</p>
    <NuxtLink v-if="slug === 'made-to-order'" class="btn" :to="localePath('/gallery/design')">{{ $t('info.made-to-order.cta') }}</NuxtLink>
  </div>
</template>

<style scoped>
.narrow { max-width: var(--container-text); }
ol { list-style: none; padding: 0; margin-block: var(--space-12); counter-reset: item; }
li { counter-increment: item; border-top: var(--rule); padding-block: var(--space-4); }
li::before { content: counter(item, decimal-leading-zero); font-size: var(--text-xs); color: var(--color-zari-text); }
h2 { font-size: var(--text-xl); margin-bottom: var(--space-2); }
</style>
