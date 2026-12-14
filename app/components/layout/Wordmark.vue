<!-- Client logo lockups: logo-1-03 (English) and logo-1-02 (Bangla). Plum on light surfaces only. -->
<script setup>
const { locale } = useI18n()
const logo = computed(() => (locale.value === 'bn'
  ? { src: '/brand/othoba-logo-bn.png', alt: 'অথবা', width: 287, height: 320 }
  : { src: '/brand/othoba-logo-en.png', alt: 'othoba', width: 340, height: 320 }))
</script>

<template>
  <img class="wordmark" v-bind="logo">
</template>

<style scoped>
.wordmark { height: var(--logo-height, 80px); width: auto; }
</style>
