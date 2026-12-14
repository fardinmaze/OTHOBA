<!-- Motif names in both languages, sliding with the scroll. Decorative: the
     same names are listed further down the page. -->
<script setup>
defineProps({ motifs: { type: Array, required: true } })
</script>

<template>
  <div class="band" aria-hidden="true">
    <div class="row" data-marquee>
      <template v-for="copy in 3" :key="copy">
        <span v-for="m in motifs" :key="m.code">{{ m.name.en }} <span lang="bn">{{ m.name.bn }}</span><UiFlower /></span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.band { overflow: hidden; padding-block: var(--space-4); background: var(--color-surface-dark); color: var(--color-text-on-brand); }
.row { display: flex; width: max-content; white-space: nowrap; font-family: var(--font-display); font-size: var(--text-2xl); }
.row > span { display: inline-flex; align-items: center; gap: var(--space-4); padding-right: var(--space-4); }
</style>
