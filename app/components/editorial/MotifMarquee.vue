<!-- Motif names in both languages, always sliding and paused on hover.
     Decorative, so hidden from screen readers. -->
<script setup>
defineProps({ motifs: { type: Array, required: true } })
</script>

<template>
  <div class="band" aria-hidden="true" data-tone="dark">
    <div class="row">
      <template v-for="copy in 3" :key="copy">
        <span v-for="m in motifs" :key="m.code">{{ m.name.en }} <span lang="bn">{{ m.name.bn }}</span><UiFlower /></span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.band { overflow: hidden; padding-block: var(--space-4); background: var(--color-surface-dark); color: var(--color-text-on-brand); }
.row { display: flex; width: max-content; white-space: nowrap; font-family: var(--font-display); font-size: var(--text-2xl); animation: slide 40s linear infinite; }
.band:hover .row { animation-play-state: paused; }
/* One of the three copies, so the loop has no seam. */
@keyframes slide { to { transform: translateX(calc(-100% / 3)); } }
@media (prefers-reduced-motion: reduce) { .row { animation: none; } }
.row > span { display: inline-flex; align-items: center; gap: var(--space-4); padding-right: var(--space-4); }
</style>
