<!-- A passage whose words light up as it is scrolled (see useReveal). -->
<script setup>
const props = defineProps({ text: { type: String, required: true } })
const words = computed(() => props.text.split(' '))
</script>

<template>
  <p class="words-scroll" data-words><template v-for="(word, i) in words" :key="i"><span>{{ word }}</span>{{ ' ' }}</template></p>
</template>

<style scoped>
.words-scroll { max-width: 36ch; margin-inline: auto; font-family: var(--font-display); font-size: var(--text-xl); line-height: var(--leading-snug); }
</style>
