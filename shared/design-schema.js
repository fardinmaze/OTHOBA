export const DESIGN_SCHEMA_VERSION = 1

export const defaultDesign = () => ({
  version: DESIGN_SCHEMA_VERSION,
  fabric: { code: null },
  ground: { colorCode: null },
  motif: { code: null, size: 'medium', density: 'regular', threadColorCode: null, secondaryThreadColorCode: null },
  border: { code: null, width: 'medium', colorCodes: [] },
  anchal: { code: null, colorCodes: [] },
  finishing: { blousePiece: true, blouseColorCode: null, pico: true, tassels: false, giftBox: true },
  notes: '',
})

export const STEPS = ['fabric', 'ground', 'motif', 'border', 'anchal', 'finishing', 'review']
export const NOTES_MAX = 500

// Copies only known keys with matching types, so untrusted input cannot add fields.
export function normalizeDesign(input) {
  const out = defaultDesign()
  const src = input && typeof input === 'object' ? input : {}
  for (const group of ['fabric', 'ground', 'motif', 'border', 'anchal', 'finishing']) {
    for (const key of Object.keys(out[group])) {
      const value = src[group]?.[key]
      if (value === undefined) continue
      const fallback = out[group][key]
      if (Array.isArray(fallback)) {
        if (Array.isArray(value)) out[group][key] = value.filter((v) => typeof v === 'string').slice(0, 2)
      } else if (typeof fallback === 'boolean') {
        out[group][key] = Boolean(value)
      } else if (typeof value === 'string' || value === null) {
        out[group][key] = value
      }
    }
  }
  if (typeof src.notes === 'string') out.notes = src.notes.slice(0, NOTES_MAX)
  return out
}

export function isStepComplete(design, step) {
  switch (step) {
    case 'fabric': return Boolean(design.fabric.code)
    case 'ground': return Boolean(design.ground.colorCode)
    case 'motif': return Boolean(design.motif.code && design.motif.threadColorCode)
    case 'border': return Boolean(design.border.code && design.border.colorCodes[0])
    case 'anchal': return Boolean(design.anchal.code)
    default: return true
  }
}

export const isDesignComplete = (design) => STEPS.every((step) => isStepComplete(design, step))

export function encodeDesign(design) {
  const bytes = new TextEncoder().encode(JSON.stringify(design))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeDesign(text) {
  try {
    const bin = atob(String(text).replace(/-/g, '+').replace(/_/g, '/'))
    return normalizeDesign(JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)))))
  } catch {
    return null
  }
}
