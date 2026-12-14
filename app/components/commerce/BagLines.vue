<script setup>
import { encodeDesign } from '#shared/design-schema'

const props = defineProps({ quote: { type: Object, default: null } })
const bag = useBagStore()
const localePath = useLocalePath()
const { l, money } = useL()
const priced = (id) => props.quote?.lines.find((line) => line.id === id)
</script>

<template>
  <ul class="lines">
    <li v-for="line in bag.lines" :key="line.id">
      <div>
        <template v-if="line.type === 'product'">
          <NuxtLink :to="localePath(`/products/${line.slug}`)">{{ l(priced(line.id)?.name) || line.slug }}</NuxtLink>
        </template>
        <template v-else>
          <p>{{ $t('bag.yourDesign') }}: {{ line.name || $t('custom.untitled') }}</p>
          <NuxtLink :to="{ path: localePath('/gallery/design'), query: { s: encodeDesign(line.design) } }">{{ $t('bag.viewDesign') }}</NuxtLink>
        </template>
        <p v-if="priced(line.id)?.madeToOrder" class="muted">{{ priced(line.id).leadTimeWeeks ? $t('custom.leadTime', { weeks: priced(line.id).leadTimeWeeks }) : $t('status.made_to_order') }}</p>
        <p v-if="priced(line.id)?.ok === false" class="warn">{{ $t('bag.unavailable') }}</p>
      </div>
      <div class="side">
        <span v-if="priced(line.id)?.ok" class="price">{{ money(priced(line.id).unitPrice * priced(line.id).qty) }}</span>
        <button class="chip" @click="bag.remove(line.id)">{{ $t('bag.remove') }}</button>
      </div>
    </li>
  </ul>
</template>

<style scoped>
.lines { list-style: none; padding: 0; margin: 0; }
li { display: flex; justify-content: space-between; gap: var(--space-4); padding-block: var(--space-4); border-bottom: var(--rule); }
p { margin: 0; }
.side { display: flex; flex-direction: column; align-items: flex-end; gap: var(--space-2); }
.warn { color: var(--color-error); }
</style>
