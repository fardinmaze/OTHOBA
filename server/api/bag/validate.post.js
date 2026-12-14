import { priceBag } from '../../utils/pricing.js'
import { quoteDesign } from '../../utils/validateDesign.js'
export default defineEventHandler(async (event) => priceBag((await readBody(event))?.lines, quoteDesign))
