import { defaultDesign, isStepComplete, normalizeDesign, STEPS } from '#shared/design-schema'
import { disallowedReason, reconcile } from '#shared/rules'

let timer
let request = 0

export const useCustomizerStore = defineStore('customizer', {
  state: () => ({
    design: defaultDesign(),
    step: 'fabric',
    name: '',
    savedId: null,
    startedFrom: null,
    catalog: null,
    failed: false,
    notices: [],
    quote: null,
    quotePending: false,
    quoteFailed: false,
  }),
  getters: {
    complete: (s) => (step) => isStepComplete(s.design, step),
    // A step opens once every earlier required step is done.
    reachable: (s) => (step) => STEPS.slice(0, STEPS.indexOf(step)).every((x) => isStepComplete(s.design, x)),
    reason: (s) => (path, value) => (s.catalog ? disallowedReason(s.design, path, value, s.catalog.rules) : null),
  },
  actions: {
    async loadCatalog() {
      this.failed = false
      try {
        this.catalog = await $fetch('/api/customizer/options')
      } catch {
        this.failed = true
      }
    },
    replace(design, { name = '', savedId = null, startedFrom = null } = {}) {
      this.design = normalizeDesign(design)
      Object.assign(this, { name, savedId, startedFrom, step: 'fabric', notices: [], quote: null })
      this.check()
    },
    check() {
      if (!this.catalog) return
      const { design, adjustments } = reconcile(this.design, this.catalog)
      this.design = design
      if (adjustments.length) this.notices = adjustments
      this.requestQuote()
    },
    set(path, value) {
      const [group, key] = path.split('.')
      if (key) this.design[group][key] = value
      else this.design[group] = value
      this.notices = []
      this.check()
    },
    requestQuote() {
      clearTimeout(timer)
      this.quotePending = true
      timer = setTimeout(async () => {
        const mine = ++request
        try {
          const quote = await $fetch('/api/designs/quote', { method: 'POST', body: this.design })
          if (mine !== request) return
          this.quote = quote
          this.quoteFailed = false
        } catch {
          if (mine === request) this.quoteFailed = true
        }
        if (mine === request) this.quotePending = false
      }, 300)
    },
  },
  persist: { pick: ['design', 'step', 'name', 'savedId', 'startedFrom'] },
})
