<script setup>
const bag = useBagStore()
const route = useRoute()
const localePath = useLocalePath()
const { money } = useL()
const { quote } = useBagQuote()
const dialog = ref(null)
// A native modal dialog traps focus and closes on Esc.
watch(() => bag.open, (open) => (open ? dialog.value?.showModal() : dialog.value?.close()))
onMounted(() => { if (bag.open) dialog.value.showModal() })
watch(() => route.path, () => { bag.open = false })
</script>

<template>
  <dialog ref="dialog" class="drawer" :aria-label="$t('nav.bag')" @close="bag.open = false; bag.added = false">
    <div class="top">
      <h2>{{ $t('nav.bag') }}</h2>
      <button class="chip" @click="bag.open = false">{{ $t('common.close') }}</button>
    </div>
    <p v-if="bag.added && bag.lines.length" role="status">{{ $t('bag.added') }}</p>
    <p v-if="!bag.lines.length" class="muted">{{ $t('bag.empty') }}</p>
    <template v-else>
      <BagLines :quote="quote" />
      <p v-if="quote" class="total"><span>{{ $t('bag.total') }}</span><span class="price">{{ money(quote.total) }}</span></p>
      <NuxtLink class="btn" :to="localePath('/checkout')">{{ $t('bag.checkout') }}</NuxtLink>
      <NuxtLink :to="localePath('/bag')">{{ $t('bag.view') }}</NuxtLink>
    </template>
    <button class="btn btn--secondary" @click="bag.open = false">{{ $t('bag.continue') }}</button>
  </dialog>
</template>

<style scoped>
.drawer { margin: 0 0 0 auto; width: min(420px, 100%); height: 100dvh; max-height: 100dvh; border: 0; padding: var(--space-6); background: var(--color-bg); color: var(--color-text); box-shadow: var(--shadow-float); }
.drawer[open] { display: flex; flex-direction: column; gap: var(--space-4); animation: slide var(--dur-base) var(--ease-drape); }
.drawer::backdrop { background: var(--color-surface-dark); opacity: 0.4; }
.top, .total { display: flex; justify-content: space-between; align-items: center; margin: 0; }
h2 { margin: 0; }
@keyframes slide { from { transform: translateX(100%); } }
</style>
