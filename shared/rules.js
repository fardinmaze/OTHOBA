// Compatibility rules, evaluated in the browser for feedback and again on the server.
const read = (design, path) => path.split('.').reduce((o, k) => o?.[k], design)

function write(design, path, value) {
  const [group, key] = path.split('.')
  design[group][key] = value
}

export function disallowedReason(design, path, value, rules) {
  return rules.find((r) => r.path === path && read(design, r.if.path) === r.if.value && r.disallowed.includes(value))?.message ?? null
}

// Returns a copy with every disallowed or retired choice reset, plus what changed and why.
export function reconcile(design, catalog) {
  const next = JSON.parse(JSON.stringify(design))
  const adjustments = []
  const known = {
    'fabric.code': catalog.fabrics,
    'ground.colorCode': catalog.colors,
    'motif.code': catalog.motifs,
    'motif.threadColorCode': catalog.colors,
    'motif.secondaryThreadColorCode': catalog.colors,
    'border.code': catalog.borders,
    'anchal.code': catalog.anchals,
    'finishing.blouseColorCode': catalog.colors,
  }
  const retired = (path) => ({
    path,
    message: { en: 'A choice in this design is no longer offered. Please choose again.', bn: 'এই নকশার একটি পছন্দ আর পাওয়া যায় না। আবার বেছে নিন।' },
  })
  for (const [path, list] of Object.entries(known)) {
    const value = read(next, path)
    if (value && !list.some((item) => item.code === value)) {
      write(next, path, null)
      adjustments.push(retired(path))
    }
  }
  for (const path of ['border.colorCodes', 'anchal.colorCodes']) {
    const codes = read(next, path)
    const kept = codes.filter((c) => catalog.colors.some((item) => item.code === c))
    if (kept.length !== codes.length) {
      write(next, path, kept)
      adjustments.push(retired(path))
    }
  }
  const fallbacks = { 'motif.size': ['medium', 'small', 'large'], 'border.width': ['medium', 'narrow', 'wide'] }
  for (const rule of catalog.rules) {
    const value = read(next, rule.path)
    if (read(next, rule.if.path) !== rule.if.value || !rule.disallowed.includes(value)) continue
    const fallback = fallbacks[rule.path]?.find((v) => !disallowedReason(next, rule.path, v, catalog.rules)) ?? null
    write(next, rule.path, fallback)
    adjustments.push({ path: rule.path, message: rule.message })
  }
  return { design: next, adjustments }
}
