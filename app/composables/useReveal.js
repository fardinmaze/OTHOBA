import gsap from 'gsap'

// Thread reveal: children marked [data-reveal] rise 24px and fade in, 80ms apart.
export function useReveal(root) {
  let context
  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    context = gsap.context(() => {
      gsap.from('[data-reveal]', { y: 24, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 })
    }, root.value)
  })
  onUnmounted(() => context?.revert())
}
