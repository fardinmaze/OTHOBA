<!-- The client's reels, silent and looping. Phones load only the first one.
     With reduced motion nothing plays until asked. -->
<script setup>
const reels = [1, 2, 3].map((n) => ({ src: `/videos/reel-${n}.mp4`, poster: `/videos/reel-${n}.jpg` }))
const videos = ref([])
const playing = ref(false)

const active = () => videos.value.filter((v) => v.getClientRects().length)
function play() {
  for (const video of active()) {
    if (!video.src) video.src = video.dataset.src
    video.muted = true
    video.play().then(() => { playing.value = true }).catch(() => {})
  }
}
function toggle() {
  if (!playing.value) return play()
  videos.value.forEach((v) => v.pause())
  playing.value = false
}
onMounted(() => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
})
</script>

<template>
  <div class="reels">
    <video v-for="reel in reels" :key="reel.src" ref="videos" :data-src="reel.src" :poster="reel.poster" muted loop playsinline preload="none" :aria-label="$t('home.heroAlt')" />
    <button class="toggle" @click="toggle">{{ playing ? $t('home.pause') : $t('home.play') }}</button>
  </div>
</template>

<style scoped>
.reels { position: absolute; inset: 0; display: grid; }
video { width: 100%; height: 100%; min-height: 0; object-fit: cover; object-position: center top; }
video:not(:first-child) { display: none; }
.toggle { position: absolute; right: var(--gutter); bottom: var(--space-4); z-index: 2; min-height: 44px; padding: 0 var(--space-4); border: 1px solid var(--color-text-on-brand); background: color-mix(in srgb, var(--color-surface-dark) 50%, transparent); color: var(--color-text-on-brand); font-size: var(--text-sm); }
@media (min-width: 1024px) {
  .reels { grid-template-columns: repeat(3, 1fr); grid-template-rows: 100%; }
  video:not(:first-child) { display: block; }
}
</style>
