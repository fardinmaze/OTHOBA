<script setup>
const props = defineProps({
  design: { type: Object, required: true },
  catalog: { type: Object, required: true },
  view: { type: String, default: 'full' },
})
const { l } = useL()
const { t } = useI18n()
const id = useId()

const find = (list, code) => list.find((item) => item.code === code)
const color = (code) => find(props.catalog.colors, code)
// Zari is painted with a gold gradient, every other thread with its flat colour.
const paint = (code, fallback) => {
  const c = color(code)
  if (!c) return fallback
  return c.isZari ? `url(#${id}-zari)` : c.hex
}

const ground = computed(() => color(props.design.ground.colorCode))
const motif = computed(() => find(props.catalog.motifs, props.design.motif.code))
const border = computed(() => find(props.catalog.borders, props.design.border.code))
const anchal = computed(() => find(props.catalog.anchals, props.design.anchal.code))
const thread = computed(() => paint(props.design.motif.threadColorCode, 'var(--color-zari)'))
const second = computed(() => paint(props.design.motif.secondaryThreadColorCode, thread.value))

const scale = computed(() => ({ small: 0.7, medium: 1, large: 1.4 })[props.design.motif.size])
const cell = computed(() => ({ sparse: 90, regular: 64, dense: 44 })[props.design.motif.density])
const borderSize = computed(() => ({ narrow: 24, medium: 40, wide: 60 })[props.design.border.width])

const tile = (svg, a, b) => svg.replaceAll('PAINT2', b).replaceAll('PAINT', a)
const motifSvg = computed(() => {
  if (!motif.value) return ''
  // Alternate tiles take the second thread.
  const at = (x, y, c) => `<g transform="translate(${x} ${y}) scale(${scale.value}) translate(-20 -20)">${tile(motif.value.svg, c, c)}</g>`
  const n = cell.value
  return at(n / 2, n / 2, thread.value) + at(n * 1.5, n * 1.5, second.value)
})
const borderPaint = computed(() => {
  const [a, b] = props.design.border.colorCodes
  const first = paint(a, thread.value)
  return [first, paint(b, first)]
})
const borderSvg = computed(() => (border.value ? `<g transform="scale(${borderSize.value / 40})">${tile(border.value.svg, ...borderPaint.value)}</g>` : ''))
const anchalPaint = computed(() => {
  const [a, b] = props.design.anchal.colorCodes
  const first = paint(a, thread.value)
  return [first, paint(b, first)]
})

const boxes = { full: '0 0 1100 460', motif: '260 100 340 220', border: '300 300 340 160', anchal: '800 0 300 460' }

const description = computed(() => {
  const parts = []
  const fabric = find(props.catalog.fabrics, props.design.fabric.code)
  if (ground.value) parts.push(`${t('custom.steps.ground')}: ${l(ground.value.name)}`)
  if (fabric) parts.push(l(fabric.name))
  if (motif.value) parts.push([l(motif.value.name), l(color(props.design.motif.threadColorCode)?.name)].filter(Boolean).join(', '))
  if (border.value) parts.push(`${t('custom.steps.border')}: ${l(border.value.name)}`)
  if (anchal.value) parts.push(`${t('custom.steps.anchal')}: ${l(anchal.value.name)}`)
  return parts.join('. ') || t('custom.previewEmpty')
})
</script>

<template>
  <figure class="preview">
    <svg :viewBox="boxes[view]" role="img" :aria-label="description" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient :id="`${id}-zari`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color: var(--gold-700)" />
          <stop offset="0.5" style="stop-color: var(--gold-200)" />
          <stop offset="1" style="stop-color: var(--gold-400)" />
        </linearGradient>
        <linearGradient :id="`${id}-drape`" x1="0" y1="0" x2="0.18" y2="0" spreadMethod="reflect">
          <stop offset="0" style="stop-color: var(--color-surface-dark); stop-opacity: 0" />
          <stop offset="1" style="stop-color: var(--color-surface-dark); stop-opacity: 0.14" />
        </linearGradient>
        <pattern :id="`${id}-weave`" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0h4v1H0zM0 0h1v4H0z" style="fill: var(--color-surface-dark); opacity: 0.08" />
        </pattern>
        <pattern :id="`${id}-motif`" :width="cell * 2" :height="cell * 2" patternUnits="userSpaceOnUse" v-html="motifSvg" />
        <pattern :id="`${id}-border`" :width="borderSize" :height="borderSize" patternUnits="userSpaceOnUse" v-html="borderSvg" />
      </defs>

      <rect width="1100" height="460" :style="{ fill: ground?.hex ?? 'var(--color-surface)' }" />
      <rect width="1100" height="460" :fill="`url(#${id}-weave)`" />

      <Transition name="swap">
        <rect v-if="motif" :key="`${motifSvg}${cell}`" y="20" width="860" height="420" :fill="`url(#${id}-motif)`" />
      </Transition>

      <Transition name="swap">
        <g v-if="anchal" :key="`${anchal.code}${anchalPaint}`" transform="translate(860 0)">
          <rect width="240" height="460" :style="{ fill: ground?.hex ?? 'var(--color-surface)' }" />
          <template v-if="anchal.code === 'bands'">
            <rect v-for="n in 7" :key="n" :x="n * 30 - 14" width="12" height="460" :style="{ fill: anchalPaint[n % 2] }" />
          </template>
          <template v-else-if="anchal.code === 'kalka-row'">
            <g v-for="n in 6" :key="n" :style="{ fill: anchalPaint[n % 2] }">
              <path :transform="`translate(50 ${n * 74 - 60}) scale(2.2)`" d="M22 6c9 8 11 18 4 24-6 5-15 2-15-6 0-6 6-9 10-6 2 2 1 5-2 5 2 3 8 1 8-5 0-4-2-8-5-12z" />
            </g>
            <rect x="16" width="10" height="460" :style="{ fill: anchalPaint[0] }" />
            <rect x="200" width="10" height="460" :style="{ fill: anchalPaint[0] }" />
          </template>
          <template v-else>
            <g v-for="row in 11" :key="row">
              <path v-for="col in 5" :key="col" :transform="`translate(${col * 44 - 30} ${row * 40 - 30})`" d="M14 0l14 14-14 14L0 14z" :style="{ fill: anchalPaint[(row + col) % 2] }" />
            </g>
          </template>
        </g>
      </Transition>

      <Transition name="swap">
        <g v-if="border" :key="borderSvg">
          <rect width="1100" :height="borderSize" :fill="`url(#${id}-border)`" />
          <rect width="1100" :height="borderSize" :fill="`url(#${id}-border)`" transform="translate(0 460) scale(1 -1)" />
        </g>
      </Transition>

      <rect width="1100" height="460" :fill="`url(#${id}-drape)`" />
    </svg>
    <figcaption aria-live="polite">{{ description }}</figcaption>
  </figure>
</template>

<style scoped>
.preview { margin: 0; position: relative; }
svg { display: block; width: 100%; max-height: 60vh; }
figcaption { font-size: var(--text-xs); color: var(--color-text-muted); padding-top: var(--space-2); }
.swap-enter-active, .swap-leave-active { transition: opacity var(--dur-base) var(--ease-silk); }
.swap-enter-from, .swap-leave-to { opacity: 0; }
</style>
