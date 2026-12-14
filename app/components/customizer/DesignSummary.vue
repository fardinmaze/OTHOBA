<script setup>
import { encodeDesign, isDesignComplete } from '#shared/design-schema'

defineProps({ shared: { type: Boolean, default: false } })
const emit = defineEmits(['copy'])
const store = useCustomizerStore()
const account = useAccountStore()
const bag = useBagStore()
const localePath = useLocalePath()
const { l, money } = useL()
const { t } = useI18n()
const message = ref('')

const rows = computed(() => {
  const { design: d, catalog: c } = store
  const name = (list, code) => l(list.find((x) => x.code === code)?.name) || t('custom.notChosen')
  return [
    ['fabric', name(c.fabrics, d.fabric.code)],
    ['ground', name(c.colors, d.ground.colorCode)],
    ['motif', `${name(c.motifs, d.motif.code)}, ${t(`custom.sizes.${d.motif.size}`)}, ${t(`custom.densities.${d.motif.density}`)}, ${name(c.colors, d.motif.threadColorCode)}`],
    ['border', `${name(c.borders, d.border.code)}, ${t(`custom.widths.${d.border.width}`)}, ${name(c.colors, d.border.colorCodes[0])}`],
    ['anchal', name(c.anchals, d.anchal.code)],
    ['finishing', c.finishing.filter((f) => d.finishing[f.code]).map((f) => l(f.name)).join(', ')],
  ]
})
const ready = computed(() => isDesignComplete(store.design) && store.quote?.valid && !store.quotePending)

const link = () => `${location.origin}${localePath('/gallery/design')}?s=${encodeDesign(store.design)}`
async function share() {
  const url = link()
  try {
    if (navigator.share) await navigator.share({ title: 'OTHOBA', url })
    else {
      await navigator.clipboard.writeText(url)
      message.value = t('custom.copied')
    }
  } catch (error) {
    if (error.name !== 'AbortError') message.value = url
  }
}
const whatsapp = () => window.open(`https://wa.me/?text=${encodeURIComponent(link())}`, '_blank', 'noopener')
function save() {
  store.savedId = account.save(store.design, store.name || t('custom.untitled'), store.savedId)
  message.value = t('custom.saved')
}
</script>

<template>
  <div class="summary">
    <h2>{{ shared ? $t('custom.sharedTitle') : $t('custom.steps.review') }}</h2>
    <dl>
      <div v-for="[key, value] in rows" :key="key">
        <dt class="eyebrow">{{ $t(`custom.steps.${key}`) }}</dt>
        <dd>{{ value }}</dd>
        <button v-if="!shared" class="edit" @click="store.step = key">{{ $t('custom.edit') }}</button>
      </div>
    </dl>
    <p v-if="store.design.notes">{{ store.design.notes }}</p>
    <p class="eyebrow estimate">{{ $t('custom.estimate') }}</p>
    <p class="price total">{{ money(store.quote?.price) }}</p>
    <p class="small">{{ $t('custom.priceNote') }}</p>
    <p v-if="store.quote?.leadTimeWeeks">{{ $t('custom.leadTime', { weeks: store.quote.leadTimeWeeks }) }}</p>

    <button v-if="shared" class="btn btn--on-brand" @click="emit('copy')">{{ $t('custom.makeCopy') }}</button>
    <template v-else>
      <label class="field">
        <span>{{ $t('custom.name') }}</span>
        <input v-model="store.name" maxlength="80">
      </label>
      <div class="buttons">
        <button class="btn btn--on-brand" :disabled="!ready" @click="bag.addDesign(store.design, store.name)">{{ $t('product.addToBag') }}</button>
        <button class="btn btn--on-brand" @click="save">{{ $t('custom.save') }}</button>
        <button class="btn btn--on-brand" @click="share">{{ $t('custom.share') }}</button>
        <button class="btn btn--on-brand" @click="whatsapp">WhatsApp</button>
      </div>
      <p v-if="!ready" class="small">{{ $t('custom.incomplete') }}</p>
    </template>
    <p role="status" class="small">{{ message }}</p>
  </div>
</template>

<style scoped>
.summary { background: var(--color-surface-brand); color: var(--color-text-on-brand); padding: var(--space-8); }
h2, .eyebrow { color: var(--color-text-on-brand); }
dl > div { display: grid; grid-template-columns: 1fr auto; border-bottom: 1px solid var(--color-zari); padding-block: var(--space-3); }
dt { grid-column: 1; margin: 0; }
dd { grid-column: 1; margin: 0; }
.edit { grid-column: 2; grid-row: 1 / 3; background: none; border: 0; text-decoration: underline; min-width: 44px; }
.total { font-size: var(--text-2xl); margin: 0; }
.estimate { margin: var(--space-4) 0 0; }
.field > span { color: var(--color-zari-soft); }
.field input { color: var(--color-text-on-brand); }
.buttons { display: flex; flex-wrap: wrap; gap: var(--space-3); }
.small { font-size: var(--text-sm); word-break: break-all; }
</style>
