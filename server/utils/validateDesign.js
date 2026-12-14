import { isDesignComplete, normalizeDesign } from '#shared/design-schema'
import { reconcile } from '#shared/rules'
import { catalog } from '../data/catalog.js'
import { priceDesign } from './pricing.js'

export function quoteDesign(input) {
  const { design, adjustments } = reconcile(normalizeDesign(input), catalog)
  // Reject unknown sizes, densities and widths that would otherwise price as zero.
  const errors = []
  if (!['small', 'medium', 'large'].includes(design.motif.size)) errors.push('motif.size')
  if (!['sparse', 'regular', 'dense'].includes(design.motif.density)) errors.push('motif.density')
  if (!['narrow', 'medium', 'wide'].includes(design.border.width)) errors.push('border.width')
  if (errors.length) return { valid: false, errors, adjustments, price: 0, breakdown: [], leadTimeWeeks: 0 }
  return { valid: isDesignComplete(design) && !adjustments.length, errors, adjustments, ...priceDesign(design) }
}
