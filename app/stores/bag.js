// The bag keeps references only. Prices always come from POST /api/bag/validate.
export const useBagStore = defineStore('bag', {
  state: () => ({ lines: [], open: false, added: false }),
  getters: { count: (s) => s.lines.reduce((n, line) => n + line.qty, 0) },
  actions: {
    addProduct(slug) {
      if (!this.lines.some((line) => line.slug === slug)) this.lines.push({ id: `p-${slug}`, type: 'product', slug, qty: 1 })
      this.added = true
      this.open = true
    },
    addDesign(design, name) {
      this.lines.push({ id: `d-${Date.now()}`, type: 'custom', name, design: JSON.parse(JSON.stringify(design)), qty: 1 })
      this.added = true
      this.open = true
    },
    remove(id) {
      this.lines = this.lines.filter((line) => line.id !== id)
    },
  },
  persist: { pick: ['lines'] },
})
