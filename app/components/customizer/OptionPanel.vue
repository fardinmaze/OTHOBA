<script setup>
const store = useCustomizerStore()
const { l, money } = useL()
const { t } = useI18n()
const d = computed(() => store.design)
const catalog = computed(() => store.catalog)
const reason = (path, value) => l(store.reason(path, value)) || undefined

const swatches = (path, { zari = true } = {}) => catalog.value.colors
  .filter((c) => zari || !c.isZari)
  .map((c) => ({ value: c.code, label: l(c.name), hex: c.hex, price: c.price, reason: reason(path, c.code) }))
const families = computed(() => [...new Set(catalog.value.colors.filter((c) => !c.isZari).map((c) => c.family))])
const groundSwatches = (family) => swatches('ground.colorCode', { zari: false })
  .filter((s) => catalog.value.colors.find((c) => c.code === s.value).family === family)
const segment = (path, values, key) => values.map((value) => ({ value, label: t(`custom.${key}.${value}`), reason: reason(path, value) }))
const setFirst = (path, code) => store.set(path, [code])

const lowContrast = computed(() => d.value.motif.threadColorCode && d.value.motif.threadColorCode === d.value.ground.colorCode)
const matchMotif = () => store.set('anchal.colorCodes', [d.value.motif.threadColorCode])
</script>

<template>
  <div>
    <h2>{{ $t(`custom.headings.${store.step}`) }}</h2>
    <p class="muted">{{ $t(`custom.help.${store.step}`) }}</p>
    <p v-for="notice in store.notices" :key="notice.path" class="notice" role="status">{{ l(notice.message) }}</p>

    <ChoiceGroup v-if="store.step === 'fabric'" kind="tile" :legend="$t('custom.steps.fabric')" :model-value="d.fabric.code"
      :items="catalog.fabrics.map((f) => ({ value: f.code, label: l(f.name), sub: `${l(f.note)} ${f.weight} g. ${money(f.price)}. ${t('custom.weeks', { weeks: f.weeks })}` }))"
      @update:model-value="store.set('fabric.code', $event)" />

    <template v-else-if="store.step === 'ground'">
      <ChoiceGroup v-for="family in families" :key="family" kind="swatch" :legend="$t(`custom.families.${family}`)" :items="groundSwatches(family)" :model-value="d.ground.colorCode" @update:model-value="store.set('ground.colorCode', $event)" />
    </template>

    <template v-else-if="store.step === 'motif'">
      <ChoiceGroup kind="tile" :legend="$t('custom.pattern')" :items="catalog.motifs.map((m) => ({ value: m.code, label: l(m.name), sub: l(m.note), svg: m.svg }))" :model-value="d.motif.code" @update:model-value="store.set('motif.code', $event)" />
      <ChoiceGroup :legend="$t('custom.size')" :items="segment('motif.size', ['small', 'medium', 'large'], 'sizes')" :model-value="d.motif.size" @update:model-value="store.set('motif.size', $event)" />
      <ChoiceGroup :legend="$t('custom.density')" :items="segment('motif.density', ['sparse', 'regular', 'dense'], 'densities')" :model-value="d.motif.density" @update:model-value="store.set('motif.density', $event)" />
      <ChoiceGroup kind="swatch" :legend="$t('custom.thread')" :items="swatches('motif.threadColorCode')" :model-value="d.motif.threadColorCode" @update:model-value="store.set('motif.threadColorCode', $event)" />
      <p v-if="lowContrast" class="notice" role="status">{{ $t('custom.lowContrast') }}</p>
      <ChoiceGroup kind="swatch" :legend="$t('custom.secondThread')" :items="swatches('motif.secondaryThreadColorCode')" :model-value="d.motif.secondaryThreadColorCode" @update:model-value="store.set('motif.secondaryThreadColorCode', $event)" />
      <button v-if="d.motif.secondaryThreadColorCode" class="chip" @click="store.set('motif.secondaryThreadColorCode', null)">{{ $t('custom.noSecond') }}</button>
    </template>

    <template v-else-if="store.step === 'border'">
      <ChoiceGroup kind="tile" :legend="$t('custom.style')" :items="catalog.borders.map((b) => ({ value: b.code, label: l(b.name), svg: b.svg }))" :model-value="d.border.code" @update:model-value="store.set('border.code', $event)" />
      <ChoiceGroup :legend="$t('custom.width')" :items="segment('border.width', ['narrow', 'medium', 'wide'], 'widths')" :model-value="d.border.width" @update:model-value="store.set('border.width', $event)" />
      <ChoiceGroup kind="swatch" :legend="$t('custom.thread')" :items="swatches('border.colorCodes')" :model-value="d.border.colorCodes[0]" @update:model-value="setFirst('border.colorCodes', $event)" />
      <ChoiceGroup v-if="d.border.colorCodes[0]" kind="swatch" :legend="$t('custom.secondThread')" :items="swatches('border.colorCodes')" :model-value="d.border.colorCodes[1]" @update:model-value="store.set('border.colorCodes', [d.border.colorCodes[0], $event])" />
    </template>

    <template v-else-if="store.step === 'anchal'">
      <ChoiceGroup kind="tile" :legend="$t('custom.style')" :items="catalog.anchals.map((a) => ({ value: a.code, label: l(a.name), price: a.price }))" :model-value="d.anchal.code" @update:model-value="store.set('anchal.code', $event)" />
      <ChoiceGroup kind="swatch" :legend="$t('custom.thread')" :items="swatches('anchal.colorCodes')" :model-value="d.anchal.colorCodes[0] ?? d.motif.threadColorCode" @update:model-value="setFirst('anchal.colorCodes', $event)" />
      <button v-if="d.motif.threadColorCode" class="chip" @click="matchMotif">{{ $t('custom.matchMotif') }}</button>
    </template>

    <template v-else-if="store.step === 'finishing'">
      <label v-for="item in catalog.finishing" :key="item.code" class="toggle">
        <input type="checkbox" :checked="d.finishing[item.code]" @change="store.set(`finishing.${item.code}`, $event.target.checked)">
        <span>{{ l(item.name) }}</span><span class="price muted">+ {{ money(item.price) }}</span>
      </label>
      <ChoiceGroup v-if="d.finishing.blousePiece" kind="swatch" :legend="$t('custom.blouseColor')" :items="swatches('finishing.blouseColorCode', { zari: false })" :model-value="d.finishing.blouseColorCode" @update:model-value="store.set('finishing.blouseColorCode', $event)" />
      <label class="field">
        <span>{{ $t('custom.note') }}</span>
        <textarea rows="3" maxlength="500" :value="d.notes" @change="store.set('notes', $event.target.value)" />
      </label>
    </template>
  </div>
</template>

<style scoped>
.notice { border-left: 2px solid var(--color-zari); padding-left: var(--space-4); color: var(--color-text-muted); }
.toggle { display: flex; gap: var(--space-4); align-items: center; min-height: 44px; border-bottom: var(--rule); }
.toggle span:last-child { margin-left: auto; }
input[type='checkbox'] { width: 20px; height: 20px; accent-color: var(--color-brand); }
</style>
