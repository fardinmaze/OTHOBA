<script setup>
const account = useAccountStore()
const localePath = useLocalePath()
const { t } = useI18n()
useHead({ title: () => `${t('nav.designs')} | OTHOBA`, meta: [{ name: 'robots', content: 'noindex' }] })
const duplicate = (d) => account.save(d.design, t('designs.copyOf', { name: d.name }), `d-${Date.now()}`)
</script>

<template>
  <div class="container page-top section">
    <SectionHeading as="h1" :eyebrow="$t('nav.designs')" :title="$t('designs.title')" :lead="$t('designs.lead')" />
    <div v-if="!account.designs.length">
      <h2>{{ $t('designs.emptyTitle') }}</h2>
      <p>{{ $t('designs.empty') }}</p>
      <NuxtLink class="btn" :to="localePath('/collections')">{{ $t('home.explore') }}</NuxtLink>
      <NuxtLink class="btn btn--secondary" :to="localePath('/gallery/design')">{{ $t('gallery.start') }}</NuxtLink>
    </div>
    <ul>
      <li v-for="d in account.designs" :key="d.id">
        <label class="field"><span>{{ $t('custom.name') }}</span><input v-model="d.name" maxlength="80"></label>
        <NuxtLink class="btn btn--sm" :to="localePath(`/gallery/design/${d.id}`)">{{ $t('designs.open') }}</NuxtLink>
        <button class="btn btn--sm btn--secondary" @click="duplicate(d)">{{ $t('designs.duplicate') }}</button>
        <button class="btn btn--sm btn--secondary" @click="account.remove(d.id)">{{ $t('bag.remove') }}</button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
ul { list-style: none; padding: 0; }
li { display: flex; flex-wrap: wrap; align-items: end; gap: var(--space-3); border-bottom: var(--rule); padding-block: var(--space-4); }
li .field { margin: 0; flex: 1 1 220px; }
</style>
