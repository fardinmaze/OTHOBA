// PLACEHOLDER seed data: every name, price, weight and lead time awaits client confirmation.
// Stands in for the Directus collections in docs/architecture.md §5.
const t = (en, bn) => ({ en, bn })

export const fabrics = [
  { code: 'cotton-84', name: t('Fine cotton, 84 count', 'মিহি সুতি, ৮৪ কাউন্ট'), note: t('Soft and breathable. Holds every motif size.', 'নরম ও আরামদায়ক। সব মাপের মোটিফ ধরে।'), count: 84, weight: 420, price: 12000, weeks: 5 },
  { code: 'half-silk-84', name: t('Half silk, 84 count', 'হাফ সিল্ক, ৮৪ কাউন্ট'), note: t('Cotton and silk, with a low sheen.', 'সুতি ও রেশম, হালকা দীপ্তি।'), count: 84, weight: 380, price: 18000, weeks: 6 },
  { code: 'muslin-100', name: t('Muslin, 100 count', 'মসলিন, ১০০ কাউন্ট'), note: t('Sheer and very fine. Smaller motifs only.', 'খুব মিহি ও স্বচ্ছ। কেবল ছোট মোটিফ।'), count: 100, weight: 300, price: 32000, weeks: 9 },
]

const color = (code, en, bn, hex, family, price = 0, isZari = false) => ({ code, name: t(en, bn), hex, family, price, isZari })
export const colors = [
  color('ivory', 'Ivory', 'হাতির দাঁত', '#F1EADA', 'naturals'),
  color('white', 'White', 'সাদা', '#FAF8F4', 'naturals'),
  color('mustard', 'Mustard', 'সরষে', '#D39A17', 'naturals', 500),
  color('crimson', 'Crimson', 'লাল', '#B3163F', 'reds', 500),
  color('maroon', 'Maroon', 'মেরুন', '#701530', 'reds', 500),
  color('blush', 'Blush pink', 'গোলাপি', '#E7A8BE', 'reds'),
  color('indigo', 'Indigo', 'নীল', '#22378A', 'blues', 500),
  color('midnight', 'Midnight', 'গাঢ় নীল', '#151A38', 'blues', 500),
  color('lilac', 'Lilac', 'হালকা বেগুনি', '#8B6DB0', 'blues'),
  color('bottle', 'Bottle green', 'গাঢ় সবুজ', '#1F4028', 'greens', 800),
  color('black', 'Black', 'কালো', '#1B1719', 'darks', 800),
  color('zari', 'Gold zari', 'সোনালি জরি', '#C39A55', 'zari', 3500, true),
]

// Tiles are drawn on a 40 x 40 grid; PAINT is replaced with the thread colour.
const motif = (code, en, bn, note, price, weeks, svg) => ({ code, name: t(en, bn), note, price: { sparse: price, regular: Math.round(price * 1.4), dense: Math.round(price * 1.9) }, weeks, svg })
export const motifs = [
  motif('buti', 'Buti', 'বুটি', t('Delicate floral motifs, scattered like little moments across the saree.', 'ছোট ছোট ফুলের নকশা, শাড়িজুড়ে ছড়িয়ে থাকা মায়াবী মুহূর্তের মতো।'), 2500, 0,
    '<path fill="PAINT" d="M18 12h4v6h6v4h-6v6h-4v-6h-6v-4h6z"/>'),
  motif('jaal', 'Jaal', 'জাল', t('Interconnected patterns forming an intricate web across the fabric.', 'পরস্পর জড়ানো নকশায় পুরো শাড়িজুড়ে তৈরি হয় সূক্ষ্ম জালের বুনন।'), 6000, 2,
    '<path fill="none" stroke="PAINT" stroke-width="1.6" d="M20 0L40 20L20 40L0 20Z"/><path fill="PAINT" d="M20 16l4 4-4 4-4-4z"/>'),
  motif('tercha', 'Tercha', 'তেরছা', t('Slanting motifs that bring movement and rhythm to the weave.', 'তির্যকভাবে সাজানো নকশায় বুননে আসে ছন্দ আর গতিময়তা।'), 4500, 1,
    '<path fill="PAINT" d="M4 32h6v6H4zM12 24h6v6h-6zM20 16h6v6h-6zM28 8h6v6h-6z"/>'),
  motif('phulwar', 'Phulwar', 'ফুলওয়ার', t('Rows of blooming floral patterns, woven with graceful detail.', 'সারি সারি ফুলের নকশায় ফুটে ওঠে বুননের কোমল সৌন্দর্য।'), 5000, 2,
    '<g fill="PAINT"><circle cx="20" cy="11" r="5"/><circle cx="29" cy="20" r="5"/><circle cx="20" cy="29" r="5"/><circle cx="11" cy="20" r="5"/><circle cx="20" cy="20" r="3"/></g>'),
  motif('panna-hazar', 'Panna hazar', 'পান্না হাজার', t('Dense, linked sprigs that resemble a thousand little emeralds.', 'ঘনভাবে জড়ানো লতাপাতার নকশা, যেন হাজারো পান্নার সমাহার।'), 9000, 4,
    '<g fill="PAINT"><path d="M10 4l6 6-6 6-6-6zM30 24l6 6-6 6-6-6z"/><path d="M28 8h4v4h-4zM8 28h4v4H8zM18 18h4v4h-4z"/></g>'),
  motif('kalka', 'Kalka', 'কলকা', t('The timeless paisley motif, inspired by the graceful shape of a teardrop.', 'অশ্রুবিন্দুর মতো বাঁকানো চিরচেনা কলকা নকশা।'), 5500, 2,
    '<path fill="PAINT" d="M22 6c9 8 11 18 4 24-6 5-15 2-15-6 0-6 6-9 10-6 2 2 1 5-2 5 2 3 8 1 8-5 0-4-2-8-5-12z"/>'),
]

// Border strips are drawn on a 40 x 40 grid; PAINT and PAINT2 are the two thread colours.
const border = (code, en, bn, price, svg) => ({ code, name: t(en, bn), price: { narrow: price, medium: Math.round(price * 1.5), wide: Math.round(price * 2.2) }, svg })
export const borders = [
  border('temple', 'Temple', 'মন্দির', 1500, '<path fill="PAINT" d="M0 40V28L20 8l20 20v12z"/><path fill="PAINT2" d="M0 0h40v5H0z"/>'),
  border('vine', 'Vine', 'লতা', 2200, '<path fill="none" stroke="PAINT" stroke-width="3" d="M0 20Q10 4 20 20T40 20"/><circle cx="10" cy="30" r="4" fill="PAINT2"/><circle cx="30" cy="10" r="4" fill="PAINT2"/>'),
  border('mat', 'Chatai', 'চাটাই', 1800, '<path fill="PAINT" d="M0 0h20v20H0zM20 20h20v20H20z"/><path fill="PAINT2" d="M20 8h20v4H20zM0 28h20v4H0z"/>'),
  border('line', 'Fine line', 'সরু রেখা', 900, '<path fill="PAINT" d="M0 4h40v8H0zM0 28h40v8H0z"/><path fill="PAINT2" d="M0 18h40v4H0z"/>'),
]

export const anchals = [
  { code: 'bands', name: t('Banded', 'ডোরা'), price: 2000, weeks: 0 },
  { code: 'kalka-row', name: t('Kalka row', 'কলকা সারি'), price: 5000, weeks: 1 },
  { code: 'hajar-buti', name: t('Heavy end', 'ভারী আঁচল'), price: 7500, weeks: 2 },
]

export const finishing = [
  { code: 'blousePiece', name: t('Blouse piece', 'ব্লাউজ পিস'), price: 1500 },
  { code: 'pico', name: t('Pico and fall', 'পিকো ও ফলস'), price: 600 },
  { code: 'tassels', name: t('Tassels', 'টাসেল'), price: 800 },
  { code: 'giftBox', name: t('Gift box', 'উপহার বাক্স'), price: 500 },
]

const muslin = { path: 'fabric.code', value: 'muslin-100' }
export const rules = [
  { if: muslin, path: 'motif.size', disallowed: ['large'], message: t('Fine muslin holds small and medium motifs only.', 'মিহি মসলিনে কেবল ছোট ও মাঝারি মোটিফ হয়।') },
  { if: muslin, path: 'border.width', disallowed: ['wide'], message: t('A wide border is too heavy for fine muslin.', 'মিহি মসলিনের জন্য চওড়া পাড় বেশি ভারী।') },
  { if: muslin, path: 'ground.colorCode', disallowed: ['black', 'bottle'], message: t('This dye is not offered on fine muslin.', 'মিহি মসলিনে এই রং পাওয়া যায় না।') },
]

export const SIZE_FACTOR = { small: 0.9, medium: 1, large: 1.2 }
export const catalog = { fabrics, colors, motifs, borders, anchals, finishing, rules }
