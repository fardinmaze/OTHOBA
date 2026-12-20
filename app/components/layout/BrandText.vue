<!-- A line of copy with the brand name (অথবা or Othoba) drawn as the client's wordmark,
     coloured for the surface behind it. The word stays as the image's alt text. -->
<script setup>
const props = defineProps({
  text: { type: String, required: true },
  // The surface: '' (light), 'dark' or 'brand'.
  tone: { type: String, default: '' },
})
const colour = computed(() => ({ dark: '-white', brand: '-gold' })[props.tone] ?? '')
const parts = computed(() => props.text.split(/(অথবা|OTHOBA|Othoba)/).filter(Boolean).map((text) => {
  const bn = text === 'অথবা'
  if (!bn && text.toLowerCase() !== 'othoba') return { text }
  return { text, src: `/brand/othoba-wordmark${bn ? '-bn' : ''}${colour.value}.png`, bn }
}))
</script>

<template>
  <template v-for="(part, i) in parts" :key="i">
    <img v-if="part.src" class="name" :class="{ 'name--bn': part.bn }" :src="part.src" :alt="part.text" :width="part.bn ? 735 : 871" height="200">
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<style scoped>
/* Sized to match the letters of the surrounding text, not its line. */
.name { display: inline-block; width: auto; height: 0.85em; vertical-align: -0.06em; }
.name--bn { height: 0.7em; vertical-align: -0.04em; }
</style>
