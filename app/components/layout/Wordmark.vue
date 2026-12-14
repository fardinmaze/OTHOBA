<!-- PLACEHOLDER: typeset wordmark. The logo files (design-system.md §2) were not in the Drive folders. -->
<script setup>
const { locale } = useI18n()
</script>

<template>
  <span class="wordmark" :lang="locale">{{ locale === 'bn' ? 'অথবা' : 'othoba' }}</span>
</template>

<style scoped>
.wordmark { font-family: var(--font-display); font-size: var(--text-xl); font-weight: 600; line-height: 1; }
.wordmark[lang='bn'] { font-family: var(--font-bangla-display); }
</style>
