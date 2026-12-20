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

// The bar takes the colours of the section under it, marked with data-tone.
const tone = ref(route.path === localePath('/') ? 'dark' : '')
let timer
function sample() {
  let found = ''
  for (const el of document.querySelectorAll('[data-tone]')) {
    const box = el.getBoundingClientRect()
    if (box.top <= 32 && box.bottom > 32) found = el.dataset.tone
  }
  tone.value = found
}
function onScroll() {
  const y = window.scrollY
  if (Math.abs(y - last) < 8) return
  away.value = y > last && y > 240 && !route.path.includes('/gallery/design')
  last = y
}
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  sample()
  // Polled, because the smooth scroller keeps moving after the scroll events stop.
  timer = setInterval(sample, 150)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  clearInterval(timer)
})
</script>

<template>
  <header class="header" :class="[{ 'header--away': away && !menu }, tone && !menu ? ['header--on-dark', `header--${tone}`] : '']">
    <div class="bar">
      <button class="menu-button" :aria-expanded="menu" aria-controls="site-nav" @click="menu = !menu">{{ $t('nav.menu') }}</button>
      <nav id="site-nav" class="nav" :class="{ 'nav--open': menu }" :aria-label="$t('nav.menu')">
        <NuxtLink v-for="key in links" :key="key" class="link" :class="{ 'link--gallery': key === 'gallery' }" :to="localePath(`/${key}`)">{{ $t(`nav.${key}`) }}<small>{{ $t(`nav.hint.${key}`) }}</small></NuxtLink>
        <NuxtLink v-for="key in more" :key="key" class="link more" :to="localePath(`/${key}`)">{{ $t(`info.${key}.title`) }}<small>{{ $t(`nav.hint.${key}`) }}</small></NuxtLink>
        <NuxtLink class="lang" :to="switchLocalePath(other)" :lang="other">{{ other === 'bn' ? 'বাংলা' : 'English' }}</NuxtLink>
      </nav>
      <NuxtLink class="home" :to="localePath('/')" aria-label="OTHOBA"><Wordmark :tone="menu ? '' : tone" /></NuxtLink>
      <div class="actions">
        <NuxtLink class="link designs" :to="localePath('/account/designs')">{{ $t('nav.designs') }}</NuxtLink>
        <NuxtLink class="btn btn--sm cta" :to="localePath('/gallery')">{{ $t('nav.gallery') }}</NuxtLink>
        <button class="link" @click="bag.open = true">{{ $t('nav.bag') }} <ClientOnly><span class="count">{{ bag.count }}</span></ClientOnly></button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header { position: fixed; inset: 0 0 auto; z-index: 20; height: var(--header-height); transition: transform var(--dur-base) var(--ease-silk); pointer-events: none; }
.header--away:not(:focus-within) { transform: translateY(-100%); }
.bar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: var(--space-4); height: 100%; padding-inline: var(--gutter); background: color-mix(in srgb, var(--color-bg) 70%, transparent); backdrop-filter: blur(18px); border-bottom: 1px solid color-mix(in srgb, var(--color-zari) 50%, transparent); pointer-events: auto; transition: background-color var(--dur-base) var(--ease-silk); --logo-height: 48px; --wordmark-height: 22px; }
.header--on-dark { --color-text: var(--color-text-on-brand); }
.header--dark .bar { background: color-mix(in srgb, var(--color-surface-dark) 45%, transparent); }
.header--brand .bar { background: color-mix(in srgb, var(--color-surface-brand) 60%, transparent); }
.header--on-dark .cta { border-color: var(--color-zari); }
.header--brand .count { background: var(--color-zari-soft); color: var(--color-text-strong); }
.link, .lang, .menu-button { font-size: 0.6875rem; text-transform: uppercase; letter-spacing: 0.14em; text-decoration: none; white-space: nowrap; color: var(--color-text); background: none; border: 0; padding: 0; min-height: 44px; display: inline-flex; align-items: center; gap: var(--space-2); }
.header:lang(bn) :is(.link, .menu-button, .cta) { letter-spacing: 0; font-size: var(--text-xs); }
.link { position: relative; }
.link::after { content: ''; position: absolute; inset: auto 0 8px; height: 1px; background: var(--color-zari); transform: scaleX(0); transform-origin: left; transition: transform var(--dur-base) var(--ease-silk); }
.link:hover::after, .link.router-link-active::after { transform: scaleX(1); }
.lang { padding-inline: var(--space-3); min-height: 26px; border: var(--rule); border-radius: var(--radius-pill); }
.count { display: inline-grid; place-items: center; min-width: 18px; height: 18px; border-radius: var(--radius-pill); background: var(--color-brand); color: var(--color-text-on-brand); letter-spacing: 0; }
.home { display: flex; }
.actions { display: flex; justify-content: flex-end; align-items: center; gap: var(--space-6); }
.cta { display: none; min-height: 34px; padding: 0 var(--space-4); border-radius: var(--radius-pill); font-size: 0.6875rem; white-space: nowrap; }
.nav { display: none; position: absolute; top: calc(100% + var(--space-2)); left: 0; right: 0; flex-direction: column; align-items: flex-start; padding: var(--space-4) var(--space-6); background: var(--color-bg); border: var(--rule); box-shadow: var(--shadow-float); }
.nav--open { display: flex; }
.menu-button { justify-self: start; }
small { display: block; margin-left: var(--space-2); font-size: var(--text-xs); text-transform: none; letter-spacing: 0; color: var(--color-text-muted); }
.nav { max-height: calc(100svh - var(--header-height) - var(--space-4)); overflow-y: auto; }
.nav .link { flex-direction: column; align-items: flex-start; justify-content: center; gap: 0; padding-block: var(--space-2); }
.nav small { margin-left: 0; }
.designs { display: none; }
@media (min-width: 1100px) {
  .bar { --wordmark-height: 28px; }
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
