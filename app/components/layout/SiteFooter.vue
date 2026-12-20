<script setup>
const localePath = useLocalePath()
const links = ['care', 'shipping', 'made-to-order', 'contact', 'privacy', 'terms']
const main = [['/collections', 'nav.collections'], ['/gallery', 'home.design'], ['/craft', 'nav.craft']]
</script>

<template>
  <footer class="footer" data-tone="brand">
    <div class="flowers" aria-hidden="true"><UiFlower v-for="n in 14" :key="n" /></div>
    <div class="container">
      <div class="logo"><Wordmark tone="brand" /></div>
      <p class="statement">{{ $t('footer.statement') }}</p>
      <nav :aria-label="$t('footer.info')">
        <NuxtLink v-for="[to, key] in main" :key="to" :to="localePath(to)">{{ $t(key) }}</NuxtLink>
        <NuxtLink v-for="slug in links" :key="slug" :to="localePath(`/${slug}`)">{{ $t(`info.${slug}.title`) }}</NuxtLink>
      </nav>
      <p class="note">{{ $t('footer.preview') }}</p>
      <p class="note"><a href="https://lipighor.com" target="_blank" rel="noopener">{{ $t('footer.fontCredit') }}</a></p>
    </div>
  </footer>
</template>

<style scoped>
.footer { background: var(--color-surface-brand); color: var(--color-text-on-brand); padding-bottom: var(--space-16); }
.flowers { display: flex; justify-content: space-between; overflow: hidden; padding: var(--space-3) var(--gutter); color: var(--color-zari); }
.container { display: grid; gap: var(--space-8); padding-top: var(--space-12); color: var(--color-zari-soft); }
nav { display: flex; flex-wrap: wrap; gap: var(--space-6); }
a { color: var(--color-text-on-brand); font-size: var(--text-sm); }
.logo { justify-self: start; --wordmark-height: 56px; }
.statement { margin: 0; font-family: var(--font-display); font-size: var(--text-xl); }
.note { font-size: var(--text-xs); margin: 0; }
</style>
