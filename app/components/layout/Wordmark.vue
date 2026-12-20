<!-- Client wordmarks, picked by the surface behind them: plum on light (logo-1-01, and the
     wordmark cut from 1-02 for Bangla), white on dark (1-05, 1-06), gold on plum (1-04, 1-07). -->
<script setup>
const props = defineProps({
  // The surface: '' (light), 'dark' or 'brand'.
  tone: { type: String, default: '' },
})
const { locale } = useI18n()
const logo = computed(() => {
  const bn = locale.value === 'bn'
  const colour = { dark: '-white', brand: '-gold' }[props.tone] ?? ''
  return { src: `/brand/othoba-wordmark${bn ? '-bn' : ''}${colour}.png`, alt: bn ? 'অথবা' : 'othoba', width: bn ? 735 : 871, height: 200 }
})
</script>

<template>
  <img class="wordmark" v-bind="logo">
</template>

<style scoped>
.wordmark { height: var(--wordmark-height, 48px); width: auto; }
</style>
