<!-- Client logos, picked by the surface behind them: plum on light (logo-1-01),
     white on dark (1-05, Bangla 1-06), gold on plum (1-04, Bangla 1-07).
     There is no plum Bangla wordmark, so Bangla light surfaces keep the lockup (1-02). -->
<script setup>
const props = defineProps({
  // The surface: '' (light), 'dark' or 'brand'.
  tone: { type: String, default: '' },
})
const { locale } = useI18n()
const logo = computed(() => {
  const bn = locale.value === 'bn'
  const alt = bn ? 'অথবা' : 'othoba'
  if (!props.tone && bn) return { src: '/brand/othoba-logo-bn.png', alt, width: 287, height: 320 }
  const colour = { dark: '-white', brand: '-gold' }[props.tone] ?? ''
  return { src: `/brand/othoba-wordmark${bn ? '-bn' : ''}${colour}.png`, alt, width: bn ? 735 : 871, height: 200, class: 'wordmark--flat' }
})
</script>

<template>
  <img class="wordmark" v-bind="logo">
</template>

<style scoped>
.wordmark { height: var(--logo-height, 80px); width: auto; }
/* The one-line wordmarks are wide, so they stand much shorter than the lockup. */
.wordmark--flat { height: var(--wordmark-height, 48px); }
</style>
