// Re-prices the bag on the server whenever its lines change.
export function useBagQuote() {
  const bag = useBagStore()
  const quote = ref(null)
  const failed = ref(false)
  async function refresh() {
    failed.value = false
    try {
      quote.value = await $fetch('/api/bag/validate', { method: 'POST', body: { lines: bag.lines } })
    } catch {
      failed.value = true
    }
  }
  onMounted(refresh)
  watch(() => bag.lines.map((line) => line.id).join(), refresh)
  return { quote, failed }
}
