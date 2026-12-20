<script setup>
const props = defineProps({ product: { type: Object, required: true } })
const { l, money } = useL()
const localePath = useLocalePath()
const alt = computed(() => l(props.product.name))
</script>

<template>
  <NuxtLink class="card" :to="localePath(`/products/${product.slug}`)">
    <div class="media">
      <NuxtImg :src="product.images[0]" :alt="alt" width="480" height="600" fit="cover" sizes="sm:50vw md:33vw lg:25vw" loading="lazy" />
      <NuxtImg v-if="product.images[1]" class="second" :src="product.images[1]" alt="" width="480" height="600" fit="cover" sizes="sm:50vw md:33vw lg:25vw" loading="lazy" />
    </div>
    <p class="eyebrow">{{ $t(`status.${product.status}`) }}</p>
    <h3>{{ l(product.name) }}</h3>
    <p v-if="$i18n.locale !== 'bn'" class="muted" lang="bn">{{ product.name.bn }}</p>
    <p class="price">{{ money(product.price) }}</p>
  </NuxtLink>
</template>

<style scoped>
.card { display: block; color: var(--color-text); text-decoration: none; }
.media { position: relative; aspect-ratio: 4 / 5; background: var(--color-surface); margin-bottom: var(--space-4); }
.media img { width: 100%; height: 100%; object-fit: cover; }
.second { position: absolute; inset: 0; opacity: 0; transition: opacity var(--dur-base) var(--ease-silk); }
@media (hover: hover) { .card:hover .second { opacity: 1; } }
h3 { font-size: var(--text-lg); margin: 0; }
p { margin: 0; }
.eyebrow { margin-bottom: var(--space-2); }
</style>
