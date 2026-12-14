// The only place prices are computed.
import { catalog, SIZE_FACTOR } from '../data/catalog.js'
import { products } from '../data/products.js'

export const ADVANCE_RATE = 0.5 // PLACEHOLDER: confirm the advance percentage with the client
const find = (list, code) => list.find((item) => item.code === code)

export function priceDesign(design) {
  const breakdown = []
  let weeks = 0
  const add = (key, label, amount) => { if (amount) breakdown.push({ key, label, amount }) }
  const color = (key, code) => {
    const c = find(catalog.colors, code)
    if (c) add(key, c.name, c.price)
  }

  const fabric = find(catalog.fabrics, design.fabric.code)
  if (fabric) { add('fabric', fabric.name, fabric.price); weeks += fabric.weeks }
  color('ground', design.ground.colorCode)
  const motif = find(catalog.motifs, design.motif.code)
  if (motif) {
    add('motif', motif.name, Math.round(motif.price[design.motif.density] * SIZE_FACTOR[design.motif.size]) || 0)
    weeks += motif.weeks
    if (design.motif.density === 'dense' && design.motif.size === 'large') weeks += 1
  }
  color('thread', design.motif.threadColorCode)
  color('thread2', design.motif.secondaryThreadColorCode)
  const border = find(catalog.borders, design.border.code)
  if (border) add('border', border.name, border.price[design.border.width] || 0)
  const anchal = find(catalog.anchals, design.anchal.code)
  if (anchal) { add('anchal', anchal.name, anchal.price); weeks += anchal.weeks }
  for (const item of catalog.finishing) {
    if (design.finishing[item.code]) add(item.code, item.name, item.price)
  }
  return { price: breakdown.reduce((sum, line) => sum + line.amount, 0), breakdown, leadTimeWeeks: weeks }
}

// Re-prices bag lines from references only; any price sent by the browser is ignored.
export function priceBag(lines, quoteDesign) {
  const priced = []
  for (const line of Array.isArray(lines) ? lines.slice(0, 20) : []) {
    if (line?.type === 'product') {
      const p = products.find((x) => x.slug === line.slug)
      if (!p || p.status === 'sold_out') { priced.push({ id: line.id, ok: false }); continue }
      const qty = p.oneOfOne ? 1 : Math.min(Math.max(Math.trunc(Number(line.qty)) || 1, 1), 5)
      priced.push({ id: line.id, ok: true, type: 'product', slug: p.slug, name: p.name, image: p.images[0], qty, unitPrice: p.price, madeToOrder: p.status === 'made_to_order' })
    } else if (line?.type === 'custom') {
      const q = quoteDesign(line.design)
      if (!q.valid) { priced.push({ id: line.id, ok: false }); continue }
      priced.push({ id: line.id, ok: true, type: 'custom', qty: 1, unitPrice: q.price, madeToOrder: true, leadTimeWeeks: q.leadTimeWeeks })
    }
  }
  const good = priced.filter((l) => l.ok)
  const sum = (list) => list.reduce((s, l) => s + l.unitPrice * l.qty, 0)
  const total = sum(good)
  const madeToOrder = sum(good.filter((l) => l.madeToOrder))
  const balance = madeToOrder - Math.round(madeToOrder * ADVANCE_RATE)
  return { lines: priced, total, payNow: total - balance, balance }
}
