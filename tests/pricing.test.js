import test from 'node:test'
import assert from 'node:assert/strict'
import { decodeDesign, defaultDesign, encodeDesign } from '../shared/design-schema.js'
import { reconcile } from '../shared/rules.js'
import { catalog } from '../server/data/catalog.js'
import { products } from '../server/data/products.js'
import { priceBag } from '../server/utils/pricing.js'
import { quoteDesign } from '../server/utils/validateDesign.js'

const complete = () => {
  const d = defaultDesign()
  d.fabric.code = 'cotton-84'
  d.ground.colorCode = 'ivory'
  d.motif.code = 'buti'
  d.motif.threadColorCode = 'crimson'
  d.border.code = 'temple'
  d.border.colorCodes = ['crimson']
  d.anchal.code = 'bands'
  return d
}

test('prices a complete design from the catalog', () => {
  const q = quoteDesign(complete())
  assert.equal(q.valid, true)
  // 12000 fabric + 3500 motif + 500 thread + 2250 border + 2000 anchal + 1500 + 600 + 500
  assert.equal(q.price, 22850)
  assert.equal(q.leadTimeWeeks, 5)
})

test('muslin resets a large motif and wide border', () => {
  const d = complete()
  d.motif.size = 'large'
  d.border.width = 'wide'
  d.fabric.code = 'muslin-100'
  const { design, adjustments } = reconcile(d, catalog)
  assert.equal(design.motif.size, 'medium')
  assert.equal(design.border.width, 'medium')
  assert.equal(adjustments.length, 2)
})

test('a retired option is cleared and the rest is kept', () => {
  const d = complete()
  d.motif.code = 'gone'
  const { design } = reconcile(d, catalog)
  assert.equal(design.motif.code, null)
  assert.equal(design.border.code, 'temple')
})

test('unknown sizes and incomplete designs are not valid', () => {
  const d = complete()
  d.motif.size = 'huge'
  assert.equal(quoteDesign(d).valid, false)
  assert.equal(quoteDesign(defaultDesign()).valid, false)
})

test('bag ignores browser prices and fixes one-of-one quantity', () => {
  const bag = priceBag([{ id: 'a', type: 'product', slug: 'crimson-buti', qty: 4, unitPrice: 1 }], quoteDesign)
  assert.equal(bag.total, 24500)
  assert.equal(bag.payNow, 24500)
})

test('made-to-order lines split advance and balance', () => {
  const bag = priceBag([{ id: 'a', type: 'custom', design: complete() }], quoteDesign)
  assert.equal(bag.payNow, 11425)
  assert.equal(bag.balance, 11425)
})

test('every product design is allowed by the rules', () => {
  for (const p of products) assert.equal(quoteDesign(p.design).valid, true, p.slug)
})

test('share links round-trip, including Bangla notes', () => {
  const d = complete()
  d.notes = 'বিয়ের জন্য'
  assert.deepEqual(decodeDesign(encodeDesign(d)), d)
  assert.equal(decodeDesign('not-a-design'), null)
})
