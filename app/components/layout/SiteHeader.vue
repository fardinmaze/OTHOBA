<script setup>
const bag = useBagStore()
const route = useRoute()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const { locale } = useI18n()
const menu = ref(false)
watch(() => route.path, () => { menu.value = false })
const links = ['collections', 'gallery', 'craft']
const more = ['care', 'shipping', 'contact']
const other = computed(() => (locale.value === 'en' ? 'bn' : 'en'))

// The bar steps aside while reading down and returns on the way up. It stays put
// in the customizer, whose preview sticks below it.
const away = ref(false)
let last = 0
function onScroll() {
  const y = window.scrollY
  if (Math.abs(y - last) < 8) return
  away.value = y > last && y > 240 && !route.path.includes('/gallery/design')
  last = y
}
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="header" :class="{ 'header--away': away && !menu }">
    <div class="bar">
      <button class="menu-button" :aria-expanded="menu" aria-controls="site-nav" @click="menu = !menu">{{ $t('nav.menu') }}</button>
      <nav id="site-nav" class="nav" :class="{ 'nav--open': menu }" :aria-label="$t('nav.menu')">
        <NuxtLink v-for="key in links" :key="key" class="link" :class="{ 'link--gallery': key === 'gallery' }" :to="localePath(`/${key}`)">{{ $t(`nav.${key}`) }}<small>{{ $t(`nav.hint.${key}`) }}</small></NuxtLink>
        <NuxtLink v-for="key in more" :key="key" class="link more" :to="localePath(`/${key}`)">{{ $t(`info.${key}.title`) }}<small>{{ $t(`nav.hint.${key}`) }}</small></NuxtLink>
        <NuxtLink class="lang" :to="switchLocalePath(other)" :lang="other">{{ other === 'bn' ? 'বাংলা' : 'English' }}</NuxtLink>
      </nav>
      <NuxtLink class="home" :to="localePath('/')" aria-label="OTHOBA"><Wordmark /></NuxtLink>
      <div class="actions">
        <NuxtLink class="link designs" :to="localePath('/account/designs')">{{ $t('nav.designs') }}</NuxtLink>
        <NuxtLink class="btn btn--sm cta" :to="localePath('/gallery')">{{ $t('nav.gallery') }}</NuxtLink>
        <button class="link" @click="bag.open = true">{{ $t('nav.bag') }} <ClientOnly><span class="count">{{ bag.count }}</span></ClientOnly></button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header { position: fixed; inset: 0 0 auto; z-index: 20; height: var(--header-height); padding: var(--space-3) var(--space-3) 0; transition: transform var(--dur-base) var(--ease-silk); pointer-events: none; }
.header--away:not(:focus-within) { transform: translateY(-100%); }
.bar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-4); height: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--space-6); background: color-mix(in srgb, var(--color-bg) 94%, transparent); backdrop-filter: blur(12px); border: 1px solid var(--color-zari); border-radius: var(--radius-pill); box-shadow: var(--shadow-float); pointer-events: auto; --logo-height: 64px; }
.link, .lang, .menu-button { font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.16em; text-decoration: none; white-space: nowrap; color: var(--color-text); background: none; border: 0; padding: 0; min-height: 44px; display: inline-flex; align-items: center; gap: var(--space-2); }
.header:lang(bn) :is(.link, .menu-button, .cta) { letter-spacing: 0; font-size: var(--text-sm); }
.link { position: relative; }
.link::after { content: ''; position: absolute; inset: auto 0 8px; height: 1px; background: var(--color-zari); transform: scaleX(0); transform-origin: left; transition: transform var(--dur-base) var(--ease-silk); }
.link:hover::after, .link.router-link-active::after { transform: scaleX(1); }
.lang { padding-inline: var(--space-3); min-height: 32px; border: var(--rule); border-radius: var(--radius-pill); }
.count { display: inline-grid; place-items: center; min-width: 22px; height: 22px; border-radius: var(--radius-pill); background: var(--color-brand); color: var(--color-text-on-brand); letter-spacing: 0; }
.home { display: flex; }
.actions { display: flex; justify-content: flex-end; align-items: center; gap: var(--space-6); }
.cta { display: none; border-radius: var(--radius-pill); white-space: nowrap; }
.nav { display: none; position: absolute; top: calc(100% + var(--space-2)); left: 0; right: 0; flex-direction: column; align-items: flex-start; padding: var(--space-4) var(--space-6); background: var(--color-bg); border: var(--rule); box-shadow: var(--shadow-float); }
.nav--open { display: flex; }
.menu-button { justify-self: start; }
small { display: block; margin-left: var(--space-2); font-size: var(--text-xs); text-transform: none; letter-spacing: 0; color: var(--color-text-muted); }
.nav { max-height: calc(100svh - var(--header-height) - var(--space-4)); overflow-y: auto; }
.nav .link { flex-direction: column; align-items: flex-start; justify-content: center; gap: 0; padding-block: var(--space-2); }
.nav small { margin-left: 0; }
.designs { display: none; }
@media (min-width: 1100px) {
  .menu-button { display: none; }
  .nav { display: flex; position: static; flex-direction: row; align-items: center; gap: var(--space-6); padding: 0; background: none; border: 0; box-shadow: none; }
  .designs { display: inline-flex; }
  .nav { max-height: none; overflow: visible; }
  .nav small, .nav .more { display: none; }
}
@media (min-width: 1360px) {
  .cta { display: inline-flex; }
  .nav .link--gallery { display: none; }
}
</style>
