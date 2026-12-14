<script setup>
const route = useRoute()
const router = useRouter()
const { l } = useL()
const { t } = useI18n()
const { data: collections } = await useFetch('/api/collections')
const { data: products } = await useFetch('/api/products')
const { data: catalog } = await useFetch('/api/customizer/options')
const collection = computed(() => collections.value.find((c) => c.slug === route.params.slug))
if (!collection.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
useHead({ title: () => `${l(collection.value?.title)} | OTHOBA` })

const mine = computed(() => products.value.filter((p) => p.collection === route.params.slug))
const names = (list, code) => l(list.find((x) => x.code === code)?.name)
// Filters live in the URL so a filtered view can be shared.
const groups = computed(() => [
  ['color', t('collections.color'), (v) => names(catalog.value.colors, v)],
  ['motif', t('custom.steps.motif'), (v) => names(catalog.value.motifs, v)],
  ['fabric', t('custom.steps.fabric'), (v) => names(catalog.value.fabrics, v)],
  ['status', t('collections.availability'), (v) => t(`status.${v}`)],
].map(([key, label, show]) => ({ key, label, options: [...new Set(mine.value.map((p) => p[key]))].map((v) => ({ value: v, label: show(v) })) })))

const setQuery = (key, value) => router.replace({ query: { ...route.query, [key]: value || undefined } })
const filtered = computed(() => Object.keys(route.query).length > 0)
const visible = computed(() => {
  const list = mine.value.filter((p) =>
    groups.value.every(({ key }) => !route.query[key] || p[key] === route.query[key]) &&
    (!route.query.max || p.price <= Number(route.query.max)))
  if (route.query.sort === 'price') return [...list].sort((a, b) => a.price - b.price)
  if (route.query.sort === 'newest') return [...list].reverse()
  return list
})
</script>

<template>
  <div class="container page-top section">
    <SectionHeading as="h1" :eyebrow="$t('nav.collections')" :title="l(collection.title)" :lead="l(collection.story)" />
    <div class="filters">
      <label v-for="g in groups" :key="g.key" class="field">
        <span>{{ g.label }}</span>
        <select :value="route.query[g.key] ?? ''" @change="setQuery(g.key, $event.target.value)">
          <option value="">{{ $t('collections.all') }}</option>
          <option v-for="o in g.options" :key="o.value" :value="o.value">{{ o.label }}</option>
        </select>
      </label>
      <label class="field">
        <span>{{ $t('collections.price') }}</span>
        <select :value="route.query.max ?? ''" @change="setQuery('max', $event.target.value)">
          <option value="">{{ $t('collections.all') }}</option>
          <option v-for="n in [20000, 25000, 30000]" :key="n" :value="String(n)">≤ ৳ {{ n.toLocaleString('en-BD') }}</option>
        </select>
      </label>
      <label class="field">
        <span>{{ $t('collections.sort') }}</span>
        <select :value="route.query.sort ?? ''" @change="setQuery('sort', $event.target.value)">
          <option value="">{{ $t('collections.featured') }}</option>
          <option value="newest">{{ $t('collections.newest') }}</option>
          <option value="price">{{ $t('collections.price') }}</option>
        </select>
      </label>
    </div>
    <p v-if="filtered"><button class="chip" @click="router.replace({ query: {} })">{{ $t('collections.clear') }}</button></p>
    <div class="grid-cards"><ProductCard v-for="p in visible" :key="p.slug" :product="p" /></div>
    <p v-if="!visible.length">{{ $t('collections.none') }}</p>
  </div>
</template>

<style scoped>
.filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 0 var(--space-6); }
</style>
