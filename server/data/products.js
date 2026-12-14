// PLACEHOLDER: names, prices, stock and craft details are not client-confirmed.
// Photographs are from the client's Drive folder.
const t = (en, bn) => ({ en, bn })
const img = (name) => `/images/sarees/${name}.jpg`

export const collections = [
  { slug: 'green-room', title: t('The Green Room', 'সবুজ ঘর'), story: t('A collection of Jamdani, brought to life through colour, texture and timeless styling.', 'রং, বুনন আর চিরকালীন সৌন্দর্যে সাজানো জামদানির এক বিশেষ সংগ্রহ।'), hero: img('pair-2') },
  { slug: 'loom-stills', title: t('Loom Stills', 'তাঁতের স্থিরচিত্র'), story: t('Beyond the styling, closer to the craft. Discover every detail of the weave.', 'সাজসজ্জার বাইরে, বুননের আরও কাছে। দেখুন প্রতিটি সুতোর নিপুণ কারুকাজ।'), hero: img('midnight-still') },
]

const design = (fabric, ground, motif, thread, border, anchal) => ({
  version: 1,
  fabric: { code: fabric },
  ground: { colorCode: ground },
  motif: { code: motif, threadColorCode: thread },
  border: { code: border, colorCodes: [thread] },
  anchal: { code: anchal },
})

const product = (slug, en, bn, collection, price, status, images, config) => ({
  slug, name: t(en, bn), collection, price, status,
  color: config.ground.colorCode, motif: config.motif.code, fabric: config.fabric.code,
  oneOfOne: status === 'ready_to_ship', images: images.map(img), design: config,
})

export const products = [
  product('crimson-buti', 'Crimson Buti', 'লাল বুটি', 'green-room', 24500, 'ready_to_ship', ['crimson-1', 'crimson-2', 'crimson-3'], design('half-silk-84', 'crimson', 'buti', 'zari', 'temple', 'hajar-buti')),
  product('midnight-tercha', 'Midnight Tercha', 'গাঢ় নীল তেরছা', 'green-room', 27500, 'ready_to_ship', ['midnight-1', 'midnight-2', 'midnight-3', 'midnight-still'], design('half-silk-84', 'midnight', 'tercha', 'mustard', 'line', 'bands')),
  product('blush-buti', 'Blush Buti', 'গোলাপি বুটি', 'green-room', 22000, 'ready_to_ship', ['blush-1', 'blush-2', 'blush-3', 'blush-still'], design('half-silk-84', 'blush', 'buti', 'zari', 'line', 'bands')),
  product('lilac-phulwar', 'Lilac Phulwar', 'বেগুনি ফুলওয়ার', 'green-room', 23500, 'made_to_order', ['lilac-1', 'lilac-2', 'lilac-3'], design('half-silk-84', 'lilac', 'phulwar', 'ivory', 'vine', 'kalka-row')),
  product('indigo-jaal', 'Indigo Jaal', 'নীল জাল', 'green-room', 29000, 'ready_to_ship', ['indigo-1', 'indigo-2', 'indigo-3'], design('half-silk-84', 'indigo', 'jaal', 'white', 'temple', 'kalka-row')),
  product('maroon-kalka', 'Maroon Kalka', 'মেরুন কলকা', 'green-room', 31000, 'ready_to_ship', ['maroon-1', 'maroon-2', 'maroon-3'], design('half-silk-84', 'maroon', 'kalka', 'zari', 'temple', 'kalka-row')),
  product('mustard-buti', 'Mustard Buti', 'সরষে বুটি', 'green-room', 21500, 'made_to_order', ['mustard-1', 'mustard-2', 'mustard-3'], design('cotton-84', 'mustard', 'buti', 'ivory', 'line', 'bands')),
  product('peach-buti', 'Peach Buti', 'পিচ বুটি', 'loom-stills', 19500, 'ready_to_ship', ['peach-still'], design('cotton-84', 'mustard', 'buti', 'white', 'line', 'bands')),
  product('forest-buti', 'Forest Buti', 'বন সবুজ বুটি', 'loom-stills', 23000, 'ready_to_ship', ['green-still'], design('cotton-84', 'bottle', 'buti', 'ivory', 'mat', 'bands')),
  product('olive-jaal', 'Olive Jaal', 'জলপাই জাল', 'loom-stills', 26000, 'ready_to_ship', ['olive-still'], design('cotton-84', 'bottle', 'jaal', 'ivory', 'mat', 'hajar-buti')),
  product('silver-buti', 'Silver Buti', 'রুপালি বুটি', 'loom-stills', 28000, 'sold_out', ['silver-still'], design('muslin-100', 'ivory', 'buti', 'white', 'line', 'bands')),
]

products.find((p) => p.slug === 'crimson-buti').description = t('A beautiful interplay of crimson and delicate buti motifs. Woven with care, this Jamdani brings understated elegance to a timeless silhouette. A piece to treasure, and perhaps one day pass on.', 'গাঢ় লালের আভায় সূক্ষ্ম বুটি নকশার মায়াবী মেলবন্ধন। যত্নে বোনা এই জামদানিতে মিশে আছে স্নিগ্ধ আভিজাত্য আর চিরকালীন সৌন্দর্য। এমন এক শাড়ি, যা আজ আপনাকে সাজাবে, হয়তো একদিন হয়ে উঠবে পরম্পরার অংশ।')
