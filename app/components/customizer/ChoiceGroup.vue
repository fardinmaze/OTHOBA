<!-- One radio group. Native radios give arrow-key movement and Space to select.
     Unavailable choices stay focusable and say why. -->
<script setup>
const props = defineProps({
  legend: { type: String, required: true },
  items: { type: Array, required: true }, // { value, label, sub?, hex?, price?, svg?, reason? }
  modelValue: { type: String, default: null },
  kind: { type: String, default: 'chip' }, // chip | swatch | tile
})
const emit = defineEmits(['update:modelValue'])
const name = useId()
const why = ref('')
const { money } = useL()
function pick(item) {
  why.value = item.reason ?? ''
  if (!item.reason) emit('update:modelValue', item.value)
}
const thumb = (svg) => svg.replaceAll('PAINT2', 'var(--color-zari)').replaceAll('PAINT', 'var(--color-brand)')
</script>

<template>
  <fieldset>
    <legend class="eyebrow">{{ legend }}</legend>
    <div :class="kind">
      <label v-for="item in items" :key="item.value" :title="item.reason || item.label" :class="{ off: item.reason }">
        <input type="radio" :name="name" :value="item.value" :checked="modelValue === item.value" :aria-disabled="!!item.reason" @change="pick(item)" @click="item.reason && ($event.preventDefault(), pick(item))">
        <span v-if="kind === 'swatch'" class="dot" :style="{ backgroundColor: item.hex }" />
        <svg v-if="kind === 'tile' && item.svg" viewBox="0 0 40 40" aria-hidden="true" v-html="thumb(item.svg)" />
        <span class="text">{{ item.label }}</span>
        <small v-if="item.sub" class="muted">{{ item.sub }}</small>
        <small v-if="item.price" class="price muted">+ {{ money(item.price) }}</small>
      </label>
    </div>
    <p v-if="why" class="muted" role="status">{{ why }}</p>
  </fieldset>
</template>

<style scoped>
fieldset { border: 0; padding: 0; margin: 0 0 var(--space-8); min-width: 0; }
.chip, .swatch, .tile { display: flex; flex-wrap: wrap; gap: var(--space-3); }
/* Reset the global .chip button look on the wrapper. */
div.chip { border: 0; padding: 0; background: none; }
label { position: relative; cursor: pointer; }
input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; margin: 0; cursor: pointer; }
label:has(input:focus-visible) { outline: 2px solid var(--color-focus); outline-offset: 3px; }
.chip label { min-height: 44px; display: inline-flex; align-items: center; gap: var(--space-2); padding: 0 var(--space-4); border: var(--rule); border-radius: var(--radius-sm); font-size: var(--text-sm); }
.chip label:has(input:checked) { border-color: var(--color-brand); background: var(--color-brand-tint); }
.swatch label { display: flex; flex-direction: column; align-items: center; width: 76px; text-align: center; font-size: var(--text-xs); line-height: var(--leading-snug); }
.dot { width: 44px; height: 44px; border-radius: var(--radius-pill); box-shadow: 0 0 0 1px var(--color-rule); margin: var(--space-1) 0 var(--space-2); }
.swatch input:checked ~ .dot { box-shadow: 0 0 0 3px var(--color-bg), 0 0 0 5px var(--color-brand); }
.tile { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); }
.tile label { display: flex; flex-direction: column; gap: var(--space-1); padding: var(--space-3); border: var(--rule); font-size: var(--text-sm); line-height: var(--leading-snug); }
.tile label:has(input:checked) { border-color: var(--color-brand); box-shadow: inset 0 0 0 1px var(--color-brand); }
.tile label:has(input:checked)::after { content: '✓'; position: absolute; top: var(--space-1); right: var(--space-2); color: var(--color-zari-text); }
.tile svg { width: 100%; max-height: 80px; }
.off { color: var(--color-text-disabled); cursor: not-allowed; }
.off .dot { background-image: linear-gradient(45deg, transparent 46%, var(--color-text-strong) 46% 54%, transparent 54%); }
.off .text { text-decoration: line-through; }
</style>
