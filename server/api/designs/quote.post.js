import { quoteDesign } from '../../utils/validateDesign.js'
export default defineEventHandler(async (event) => quoteDesign(await readBody(event)))
