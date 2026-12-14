<script setup>
import { decodeDesign, defaultDesign, encodeDesign, STEPS } from '#shared/design-schema'

definePageMeta({ layout: 'customizer', key: 'customizer' })

const store = useCustomizerStore()
const account = useAccountStore()
const route = useRoute()
const router = useRouter()
const localePath = useLocalePath()
const { t } = useI18n()
const { l } = useL()
useHead({ title: () => `${t('custom.title')} | OTHOBA`, meta: [{ name: 'robots', content: 'noindex' }] })

// A shared link renders read-only and never touches the visitor's own draft.
const shared = ref(null)
const ready = ref(false)
const view = ref('full')
const views = ['full', 'motif', 'border', 'anchal']
const confirm = ref(null)
let draft = null

async function load() {
  await store.loadCatalog()
  if (!store.catalog) return
  const { s, d, from } = route.query
  const saved = account.designs.find((x) => x.id === route.params.id)
  const sharedDesign = s ? decodeDesign(s) : null
  const linked = d ? decodeDesign(d) : null
  if (sharedDesign) {
    draft = JSON.parse(JSON.stringify(store.$state))
    store.replace(sharedDesign)
    shared.value = sharedDesign
  } else if (saved) {
    store.replace(saved.design, { name: saved.name, savedId: saved.id })
  } else if (from) {
    try {
      const product = await $fetch(`/api/products/${encodeURIComponent(from)}`)
      store.replace(product.design, { startedFrom: product.name })
    } catch {
      store.check()
    }
  } else if (linked && encodeDesign(linked) !== encodeDesign(store.design)) {
    store.replace(linked)
  } else {
    store.check()
  }
  ready.value = true
}
onMounted(load)

function restoreDraft() {
  if (!draft) return
  const { design, step, name, savedId, startedFrom } = draft
  store.$patch((state) => Object.assign(state, { design, step, name, savedId, startedFrom }))
  draft = null
}
onBeforeUnmount(restoreDraft)

function makeCopy() {
  draft = null
  shared.value = null
  router.replace({ path: localePath('/gallery/design') })
}

watch(() => store.step, (step) => {
  view.value = ['motif', 'border', 'anchal'].includes(step) ? step : 'full'
}, { immediate: true })
// The address bar always holds the current design, so refresh and sharing keep it.
watch(() => (ready.value && !shared.value ? encodeDesign(store.design) : null), (d) => {
  if (d) router.replace({ path: localePath('/gallery/design'), query: { d } })
})

const index = computed(() => STEPS.indexOf(store.step))
const go = (step) => { if (store.reachable(step)) store.step = step }
function startOver() {
  confirm.value.close()
  store.replace(defaultDesign())
}
</script>

<template>
  <div class="page-top">
    <div v-if="store.failed" class="container section">
      <h1>{{ $t('custom.loadFailed') }}</h1>
      <button class="btn" @click="load">{{ $t('common.retry') }}</button>
    </div>
    <div v-else-if="!ready" class="container section loading" role="status">
      <UiFlower /> {{ $t('common.loading') }}
    </div>

    <div v-else-if="shared" class="container section shared">
      <SareePreview :design="store.design" :catalog="store.catalog" />
      <DesignSummary shared @copy="makeCopy" />
    </div>

    <template v-else>
      <p v-if="store.startedFrom" class="container started">{{ $t('custom.startedFrom', { name: l(store.startedFrom) }) }}</p>
      <div class="workspace">
        <nav class="rail" :aria-label="$t('custom.title')">
          <ol>
            <li v-for="(step, i) in STEPS" :key="step">
              <button :class="{ current: step === store.step }" :aria-current="step === store.step ? 'step' : undefined" :disabled="!store.reachable(step)" @click="go(step)">
                <span class="num">{{ step !== 'review' && store.complete(step) && store.reachable(step) && i < index ? '✓' : i + 1 }}</span>
                {{ $t(`custom.steps.${step}`) }}
              </button>
            </li>
          </ol>
          <button class="chip" @click="confirm.showModal()">{{ $t('custom.startOver') }}</button>
        </nav>

        <div class="stage">
          <SareePreview :design="store.design" :catalog="store.catalog" :view="view" />
          <div class="views" role="group" :aria-label="$t('custom.view')">
            <button v-for="v in views" :key="v" class="chip" :aria-pressed="view === v" @click="view = v">{{ $t(`custom.views.${v}`) }}</button>
          </div>
        </div>

        <section class="panel">
          <DesignSummary v-if="store.step === 'review'" />
          <OptionPanel v-else />
        </section>
      </div>

      <div class="bar">
        <PriceTicker />
        <div>
          <button class="btn btn--secondary btn--sm" :disabled="index === 0" @click="store.step = STEPS[index - 1]">{{ $t('custom.back') }}</button>
          <button v-if="store.step !== 'review'" class="btn btn--sm" :disabled="!store.complete(store.step)" @click="store.step = STEPS[index + 1]">{{ $t(STEPS[index + 1] === 'review' ? 'custom.toReview' : 'custom.next') }}</button>
        </div>
      </div>
    </template>

    <dialog ref="confirm" class="confirm">
      <p>{{ $t('custom.confirmClear') }}</p>
      <button class="btn btn--sm" @click="startOver">{{ $t('custom.startOver') }}</button>
      <button class="btn btn--secondary btn--sm" @click="confirm.close()">{{ $t('common.cancel') }}</button>
    </dialog>
  </div>
</template>

<style scoped>
.loading { color: var(--color-zari-text); min-height: 60vh; }
.started { color: var(--color-text-muted); margin-block: var(--space-4) 0; }
.shared { display: grid; gap: var(--gutter); }
.workspace { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--space-4); padding: var(--space-4) var(--gutter) var(--space-32); }
.stage { position: sticky; top: var(--header-height); z-index: 5; background: var(--color-bg); padding-bottom: var(--space-2); }
.stage :deep(svg) { max-height: 34vh; }
.views { display: flex; flex-wrap: wrap; gap: var(--space-2); }
ol { display: flex; overflow-x: auto; gap: var(--space-4); list-style: none; padding: 0; margin: 0 0 var(--space-4); }
.rail li button { display: flex; align-items: center; gap: var(--space-2); white-space: nowrap; min-height: 44px; background: none; border: 0; padding: 0; color: var(--color-text-muted); }
.rail li button.current { color: var(--color-brand); font-weight: 500; }
.rail li button:disabled { color: var(--color-text-disabled); cursor: not-allowed; }
.num { display: inline-grid; place-items: center; width: 24px; height: 24px; border: var(--rule); border-radius: var(--radius-pill); font-size: var(--text-xs); color: var(--color-zari-text); }
.bar { position: fixed; inset: auto 0 0; z-index: 10; display: flex; justify-content: space-between; align-items: center; gap: var(--space-3); padding: var(--space-3) var(--gutter); background: var(--color-bg); border-top: var(--rule); }
.bar > div:last-child { display: flex; gap: var(--space-2); }
.confirm { border: var(--rule); padding: var(--space-8); background: var(--color-bg); }
.confirm::backdrop { background: var(--color-surface-dark); opacity: 0.4; }
@media (min-width: 1024px) {
  .workspace { grid-template-columns: 180px minmax(0, 1fr) 420px; align-items: start; gap: var(--gutter); }
  .stage { top: 112px; }
  .stage :deep(svg) { max-height: 60vh; }
  ol { flex-direction: column; overflow: visible; gap: 0; }
  .rail { position: sticky; top: 112px; }
}
</style>
