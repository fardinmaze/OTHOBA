import { products } from '../../data/products.js'
export default defineEventHandler((event) => {
  const product = products.find((p) => p.slug === getRouterParam(event, 'slug'))
  if (!product) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return product
})
