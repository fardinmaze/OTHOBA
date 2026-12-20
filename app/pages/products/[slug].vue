<script setup>
const route = useRoute()
const localePath = useLocalePath()
const bag = useBagStore()
const { l, money } = useL()
const { data: product, error } = await useFetch(() => `/api/products/${route.params.slug}`)
if (error.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const { data: all } = await useFetch('/api/products')
const { data: catalog } = await useFetch('/api/customizer/options')
useHead({ title: () => `${l(product.value?.name)} | OTHOBA` })

const active = ref(0)
const zoom = ref(null)
const related = computed(() => all.value.filter((p) => p.collection === product.value.collection && p.slug !== product.value.slug).slice(0, 4))
const name = (list, code) => l(list.find((x) => x.code === code)?.name)
</script>

<template>
  <div class="container page-top section">
    <div class="layout">
      <div class="gallery">
        <button class="main" :aria-label="$t('product.zoom')" @click="zoom.showModal()">
          <NuxtImg :src="product.images[active]" :alt="l(product.name)" width="900" height="1125" fit="cover" sizes="sm:100vw md:55vw" />
        </button>
        <div v-if="product.images.length > 1" class="thumbs">
          <button v-for="(src, i) in product.images" :key="src" :aria-label="`${l(product.name)} ${i + 1}`" :aria-pressed="i === active" @click="active = i">
            <NuxtImg :src="src" alt="" width="96" height="120" fit="cover" />
          </button>
        </div>
      </div>

      <div>
        <p class="eyebrow">{{ $t(`status.${product.status}`) }}<template v-if="product.oneOfOne"> · {{ $t('product.oneOfOne') }}</template></p>
        <h1>{{ l(product.name) }}</h1>
        <p v-if="$i18n.locale !== 'bn'" class="muted" lang="bn">{{ product.name.bn }}</p>
        <p class="price amount">{{ money(product.price) }}</p>
        <p v-if="product.description">{{ l(product.description) }}</p>
        <div class="actions">
          <template v-if="product.status === 'sold_out'">
            <p>{{ $t('product.soldOut') }}</p>
          </template>
          <button v-else class="btn" @click="bag.addProduct(product.slug)">{{ $t('product.addToBag') }}</button>
          <NuxtLink class="btn btn--secondary" :to="{ path: localePath('/gallery/design'), query: { from: product.slug } }">{{ $t('product.makeYours') }}</NuxtLink>
        </div>
        <details open>
          <summary>{{ $t('product.specs') }}</summary>
          <dl>
            <dt>{{ $t('custom.steps.fabric') }}</dt><dd>{{ name(catalog.fabrics, product.fabric) }}</dd>
            <dt>{{ $t('product.ground') }}</dt><dd>{{ name(catalog.colors, product.color) }}</dd>
            <dt>{{ $t('custom.steps.motif') }}</dt><dd>{{ name(catalog.motifs, product.motif) }}</dd>
          </dl>
        </details>
        <details>
          <summary>{{ $t('product.weaver') }}</summary>
          <p>{{ $t('product.weaverPending') }}</p>
        </details>
        <details>
          <summary>{{ $t('product.care') }}</summary>
          <p v-for="n in 4" :key="n">{{ $t(`info.care.items.${n}.body`) }}</p>
        </details>
        <details>
          <summary>{{ $t('product.shipping') }}</summary>
          <p>{{ $t('info.shipping.pending') }}</p>
        </details>
      </div>
    </div>

    <section v-if="related.length" class="section">
      <SectionHeading :title="$t('product.related')" :lead="$t('product.relatedLead')" />
      <div class="grid-cards"><ProductCard v-for="p in related" :key="p.slug" :product="p" /></div>
    </section>

    <dialog ref="zoom" class="zoom" @click="zoom.close()">
      <img :src="product.images[active]" :alt="l(product.name)">
      <button class="chip" autofocus>{{ $t('common.close') }}</button>
    </dialog>
  </div>
</template>

<style scoped>
.layout { display: grid; gap: var(--gutter); }
@media (min-width: 1024px) { .layout { grid-template-columns: 7fr 5fr; align-items: start; } }
.main { display: block; width: 100%; border: 0; padding: 0; background: var(--color-surface); cursor: zoom-in; }
.main img { width: 100%; height: auto; aspect-ratio: 4 / 5; object-fit: cover; }
.thumbs { display: flex; gap: var(--space-3); margin-top: var(--space-3); overflow-x: auto; }
.thumbs button { border: 1px solid transparent; padding: 0; background: none; flex: none; }
.thumbs button[aria-pressed='true'] { border-color: var(--color-brand); }
.amount { font-size: var(--text-xl); }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-block: var(--space-8); }
details { border-top: var(--rule); padding-block: var(--space-3); }
summary { cursor: pointer; min-height: 32px; }
dl { display: grid; grid-template-columns: auto 1fr; gap: var(--space-2) var(--space-6); }
dt { color: var(--color-text-muted); } dd { margin: 0; }
.zoom { border: 0; padding: var(--space-4); background: var(--color-bg); max-width: 96vw; max-height: 96vh; }
.zoom img { max-height: 84vh; margin-bottom: var(--space-3); }
</style>
