// Saved designs live in this browser until accounts exist (docs/architecture.md §5.3).
export const useAccountStore = defineStore('account', {
  state: () => ({ designs: [] }),
  actions: {
    save(design, name, id) {
      const entry = { id: id ?? `d-${Date.now()}`, name, design: JSON.parse(JSON.stringify(design)), savedAt: new Date().toISOString() }
      const at = this.designs.findIndex((d) => d.id === entry.id)
      if (at >= 0) this.designs[at] = entry
      else this.designs.unshift(entry)
      return entry.id
    },
    remove(id) {
      this.designs = this.designs.filter((d) => d.id !== id)
    },
  },
  persist: true,
})
