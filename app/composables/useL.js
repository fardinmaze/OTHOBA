// Picks the current language from a { en, bn } catalog field, and formats money.
export function useL() {
  const { locale } = useI18n()
  const l = (field) => field?.[locale.value] ?? field?.en ?? ''
  const money = (amount) => `৳ ${new Intl.NumberFormat(locale.value === 'bn' ? 'bn-BD' : 'en-BD').format(amount ?? 0)}`
  return { l, money }
}
