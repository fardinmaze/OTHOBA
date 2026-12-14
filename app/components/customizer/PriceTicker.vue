<script setup>
import gsap from 'gsap'

const store = useCustomizerStore()
const { l, money } = useL()
const shown = ref(store.quote?.price ?? 0)
const counter = { value: shown.value }
watch(() => store.quote?.price, (price) => {
  if (price === undefined) return
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  gsap.to(counter, { value: price, duration: still ? 0 : 0.45, onUpdate: () => { shown.value = Math.round(counter.value) } })
}, { immediate: true })
</script>

<template>
  <div class="ticker" :class="{ pending: store.quotePending }">
    <p class="muted">{{ $t('custom.estimate') }}</p>
    <details>
      <summary><span class="price total">{{ money(shown) }}</span></summary>
      <ul>
        <li v-for="line in store.quote?.breakdown" :key="line.key"><span>{{ l(line.label) }}</span><span class="price">{{ money(line.amount) }}</span></li>
      </ul>
    </details>
    <p class="muted">
      <template v-if="store.quoteFailed">{{ $t('custom.quoteFailed') }}</template>
      <template v-else-if="store.quote?.leadTimeWeeks">{{ $t('custom.leadTime', { weeks: store.quote.leadTimeWeeks }) }}</template>
    </p>
    <span class="sr" aria-live="polite">{{ store.quote ? money(store.quote.price) : '' }}</span>
  </div>
</template>

<style scoped>
.ticker { position: relative; }
.pending .total { opacity: 0.5; }
.total { font-size: var(--text-xl); }
summary { cursor: pointer; }
ul { position: absolute; bottom: 100%; left: 0; width: min(320px, 90vw); margin: 0; padding: var(--space-4); list-style: none; background: var(--color-bg); box-shadow: var(--shadow-float); font-size: var(--text-sm); }
li { display: flex; justify-content: space-between; gap: var(--space-4); }
p { margin: 0; font-size: var(--text-xs); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
</style>
