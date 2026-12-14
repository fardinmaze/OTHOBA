<script setup>
const bag = useBagStore()
const localePath = useLocalePath()
const { t } = useI18n()
const { quote, failed } = useBagQuote()
useHead({ title: () => `${t('nav.bag')} | OTHOBA`, meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <div class="container page-top section narrow">
    <h1>{{ $t('nav.bag') }}</h1>
    <template v-if="!bag.lines.length">
      <p>{{ $t('bag.empty') }}</p>
      <NuxtLink class="btn" :to="localePath('/collections')">{{ $t('home.explore') }}</NuxtLink>
    </template>
    <template v-else>
      <BagLines :quote="quote" />
      <p v-if="failed" role="alert">{{ $t('bag.failed') }}</p>
      <OrderSummary v-if="quote" :quote="quote" />
      <NuxtLink class="btn" :to="localePath('/checkout')">{{ $t('bag.checkout') }}</NuxtLink>
    </template>
  </div>
</template>

<style scoped>
.narrow { max-width: var(--container-text); }
</style>
