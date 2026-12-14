import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'

// Eased wheel scrolling for the default layout. Touch keeps native scrolling,
// and reduced motion turns it off. Anything position: fixed or sticky must sit
// outside #smooth-content.
export function useSmoothScroll() {
  const nuxt = useNuxtApp()
  let media
  let unhook
  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
    media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1 })
      // A new page starts where the router put it, without gliding there.
      unhook = nuxt.hook('page:finish', () => requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        smoother.scrollTop(window.scrollY)
      }))
      return () => {
        unhook()
        smoother.kill()
      }
    })
  })
  onUnmounted(() => media?.revert())
}
