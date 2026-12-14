<script setup>
defineProps({ solid: { type: Boolean, default: false } })
const bag = useBagStore()
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale } = useI18n()
const scrolled = ref(false)
const menu = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 80 }
onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onUnmounted(() => window.removeEventListener('scroll', onScroll))
watch(() => route.path, () => { menu.value = false })
const overHero = computed(() => route.path === localePath('/'))
const links = [['/collections', 'nav.collections'], ['/gallery', 'nav.gallery'], ['/craft', 'nav.craft']]
const other = computed(() => (locale.value === 'en' ? 'bn' : 'en'))
</script>

<template>
  <header class="header" :class="{ 'header--clear': overHero && !solid && !scrolled && !menu }">
    <button class="menu-button" :aria-expanded="menu" aria-controls="site-nav" @click="menu = !menu">{{ $t('nav.menu') }}</button>
    <nav id="site-nav" class="nav" :class="{ 'nav--open': menu }" :aria-label="$t('nav.menu')">
      <NuxtLink v-for="[to, key] in links" :key="to" :to="localePath(to)">{{ $t(key) }}</NuxtLink>
      <NuxtLink :to="switchLocalePath(other)" :lang="other">{{ other === 'bn' ? 'বাংলা' : 'English' }}</NuxtLink>
    </nav>
    <NuxtLink class="home" :to="localePath('/')" aria-label="OTHOBA"><Wordmark /></NuxtLink>
    <div class="actions">
      <NuxtLink class="designs" :to="localePath('/account/designs')">{{ $t('nav.designs') }}</NuxtLink>
      <button @click="bag.open = true">{{ $t('nav.bag') }} <ClientOnly><span>({{ bag.count }})</span></ClientOnly></button>
    </div>
  </header>
</template>

<style scoped>
.header { position: fixed; inset: 0 0 auto; z-index: 20; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-4); height: 72px; padding-inline: var(--gutter); background: var(--color-bg); border-bottom: var(--rule); transition: background-color var(--dur-fast); }
.header--clear { background: transparent; border-color: transparent; }
.header--clear, .header--clear a, .header--clear button { color: var(--color-text-on-brand); }
a, button { font-size: var(--text-sm); text-decoration: none; color: var(--color-text); background: none; border: 0; padding: 0; min-height: 44px; display: inline-flex; align-items: center; }
.home { color: var(--color-brand); }
.actions { display: flex; justify-content: flex-end; gap: var(--space-6); }
.nav { display: none; position: absolute; top: 72px; left: 0; right: 0; flex-direction: column; padding: var(--space-4) var(--gutter); background: var(--color-bg); border-bottom: var(--rule); }
.nav--open { display: flex; }
.nav a { color: var(--color-text); }
.menu-button { justify-self: start; }
.designs { display: none; }
@media (min-width: 1024px) {
  .menu-button { display: none; }
  .nav { display: flex; position: static; flex-direction: row; gap: var(--space-8); padding: 0; background: none; border: 0; }
  .header--clear .nav a { color: var(--color-text-on-brand); }
  .designs { display: inline-flex; }
}
</style>
