<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  as: { type: String, default: 'h2' },
})
</script>

<template>
  <div class="heading">
    <p v-if="eyebrow" class="eyebrow" data-reveal><BrandText :text="eyebrow" /></p>
    <component :is="as" data-reveal><BrandText :text="title" /></component>
    <p v-if="lead" class="muted" data-reveal>{{ lead }}</p>
  </div>
</template>

<style scoped>
.heading { margin-bottom: var(--space-12); }
</style>
