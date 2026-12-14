<!-- The client's films, silent and looping. A film loads and plays only while it
     is on screen. With reduced motion nothing plays until asked. -->
<script setup>
const props = defineProps({
  // File names in public/videos, without the extension.
  names: { type: Array, required: true },
})

const videos = ref([])
const wanted = ref(false)
const visible = new Set()
let observer

function sync() {
  for (const video of videos.value) {
    if (!wanted.value || !visible.has(video)) {
      video.pause()
      continue
    }
    if (!video.src) video.src = video.dataset.src
    video.muted = true
    video.play().catch((error) => {
      if (error.name === 'NotAllowedError') wanted.value = false
    })
  }
}
function toggle() {
  wanted.value = !wanted.value
  sync()
}
onMounted(() => {
  wanted.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) visible[isIntersecting ? 'add' : 'delete'](target)
    sync()
  }, { threshold: 0.2 })
  videos.value.forEach((video) => observer.observe(video))
})
onUnmounted(() => observer?.disconnect())
</script>

<template>
  <div class="reels" :class="{ 'reels--many': props.names.length > 1 }">
    <div class="track">
      <video v-for="name in props.names" :key="name" ref="videos" :data-src="`/videos/${name}.mp4`" :poster="`/videos/${name}.jpg`" muted loop playsinline preload="none" :aria-label="$t('home.heroAlt')" />
    </div>
    <button class="toggle" @click="toggle">{{ wanted ? $t('home.pause') : $t('home.play') }}</button>
  </div>
</template>

<style scoped>
.reels { position: relative; height: 100%; }
.track { height: 100%; }
video { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center top; }
.toggle { position: absolute; right: var(--space-4); bottom: var(--space-4); z-index: 2; min-height: 44px; padding: 0 var(--space-4); border: 1px solid var(--color-text-on-brand); border-radius: var(--radius-pill); background: color-mix(in srgb, var(--color-surface-dark) 50%, transparent); color: var(--color-text-on-brand); font-size: var(--text-sm); }
.reels--many .track { display: flex; gap: var(--space-4); overflow-x: auto; scroll-snap-type: x mandatory; }
.reels--many video { flex: 0 0 75%; height: auto; aspect-ratio: 9 / 16; scroll-snap-align: center; }
.reels--many .toggle { position: static; display: block; margin: var(--space-6) auto 0; }
@media (min-width: 768px) {
  .reels--many video { flex: 1 1 0; min-width: 0; }
}
</style>
