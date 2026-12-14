<script setup>
const bag = useBagStore()
const localePath = useLocalePath()
const { t } = useI18n()
const { quote, failed } = useBagQuote()
useHead({ title: () => `${t('nav.bag')} | OTHOBA`, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div class="container page-top section narrow">
    <h1>{{ $t(bag.lines.length ? 'bag.title' : 'bag.emptyTitle') }}</h1>
    <template v-if="!bag.lines.length">
      <p>{{ $t('bag.empty') }}</p>
      <NuxtLink class="btn" :to="localePath('/collections')">{{ $t('bag.discover') }}</NuxtLink>
    </template>
    <template v-else>
      <BagLines :quote="quote" />
      <p v-if="failed" role="alert">{{ $t('bag.failed') }}</p>
      <OrderSummary v-if="quote" :quote="quote" />
      <p class="muted">{{ $t('bag.reassurance') }}</p>
      <NuxtLink class="btn" :to="localePath('/checkout')">{{ $t('bag.checkout') }}</NuxtLink>
    </template>
  </div>
</template>

<style scoped>
.narrow { max-width: var(--container-text); }
</style>
