// China Eatery menu — single source of truth for the website and order pricing.
// Prices come from the restaurant's last published menu and MUST be confirmed with the owner.
// An option with price: null shows "Ask" on the site and is priced at pickup.
// `photo` is the image slot: drop public/img/<photo>.jpg in and the site picks it up automatically.

const MENU = [
  {
    id: 'favorites',
    name: 'House Favorites',
    note: 'The dishes Old Orchard regulars come back for.',
    items: [
      { id: 'orange-chicken', name: 'Orange Chicken', desc: 'Crispy chicken tossed in a sweet, tangy orange glaze.', options: [{ label: '', price: null }], photo: 'orange-chicken', tag: 'Fan favorite' },
      { id: 'general-tso', name: "General Tso's Chicken", desc: 'Crispy chunks in a sweet and spicy sauce.', options: [{ label: '', price: null }], photo: 'general-tso', tag: 'Spicy' },
      { id: 'hunan-chicken', name: 'Hunan Chicken', desc: 'Chicken and crisp vegetables in a spicy Hunan sauce.', options: [{ label: '', price: null }], photo: 'hunan-chicken', tag: 'Spicy' },
      { id: 'buddhas-delight', name: "Buddha's Delight", desc: 'Mixed vegetables stir-fried in a light house sauce.', options: [{ label: '', price: null }], photo: 'buddhas-delight', tag: 'Vegetarian' },
    ],
  },
  {
    id: 'appetizers',
    name: 'Appetizers',
    note: 'Crab rangoon is made with imitation crab meat.',
    items: [
      { id: 'egg-roll', name: 'Egg Roll', desc: 'Golden and crispy, the classic.', options: [{ label: '', price: null }], photo: 'egg-roll' },
      { id: 'crab-rangoon', name: 'Crab Rangoon', desc: 'Crispy wontons filled with creamy crab and cheese.', options: [{ label: '', price: null }], photo: 'crab-rangoon' },
      { id: 'teriyaki-chicken', name: 'Teriyaki Chicken', desc: 'Skewered and glazed.', options: [{ label: 'Small', price: 4.75 }, { label: 'Large', price: 8.25 }], photo: 'teriyaki' },
      { id: 'chicken-wings', name: 'Fried Chicken Wings', desc: 'Crispy, juicy, takeout-style wings.', options: [{ label: 'Small', price: 5.35 }, { label: 'Large', price: 8.25 }], photo: 'wings' },
      { id: 'chicken-fingers', name: 'Chicken Fingers', desc: 'A China Eatery tidbit.', options: [{ label: '', price: 9.75 }], photo: 'chicken-fingers' },
    ],
  },
  {
    id: 'soups',
    name: 'Soups',
    note: '',
    items: [
      { id: 'egg-drop', name: 'Egg Drop Soup', desc: 'Silky, warm, and comforting.', options: [{ label: '', price: null }] },
      { id: 'chicken-rice-soup', name: 'Chicken Rice Soup', desc: '', options: [{ label: '', price: 3.15 }] },
      { id: 'veg-soup', name: 'Chinese Vegetable Soup', desc: '', options: [{ label: '', price: 3.15 }] },
    ],
  },
  {
    id: 'sweet-sour',
    name: 'Sweet & Sour',
    note: 'Served with white rice.',
    items: [
      { id: 'ss-pork', name: 'Sweet & Sour Pork', desc: '', options: [{ label: '', price: 8.95 }] },
      { id: 'ss-shrimp', name: 'Sweet & Sour Shrimp', desc: '', options: [{ label: '', price: 9.5 }] },
    ],
  },
  {
    id: 'lunch',
    name: 'Lunch Specials',
    note: 'Served with pork fried rice.',
    items: [
      { id: 'lunch-beef-broccoli', name: 'Beef with Broccoli', desc: 'Tender beef and fresh broccoli in brown sauce.', options: [{ label: '', price: 6.5 }], photo: 'beef-broccoli' },
      { id: 'lunch-ss-chicken', name: 'Sweet & Sour Chicken', desc: '', options: [{ label: '', price: 6.25 }] },
    ],
  },
];

const index = new Map();
for (const cat of MENU) for (const item of cat.items) index.set(item.id, item);

// Turns raw cart lines from the browser into trusted, server-priced lines.
function priceCart(lines) {
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 60) return null;
  const out = [];
  let subtotal = 0;
  let unpriced = 0;
  for (const line of lines) {
    const item = index.get(String(line && line.id));
    if (!item) return null;
    const opt = item.options[Number(line.option) || 0];
    const qty = Math.floor(Number(line.qty));
    if (!opt || !Number.isFinite(qty) || qty < 1 || qty > 50) return null;
    const name = opt.label ? `${item.name} (${opt.label})` : item.name;
    const lineTotal = opt.price == null ? null : Math.round(opt.price * qty * 100) / 100;
    if (lineTotal == null) unpriced += qty;
    else subtotal += lineTotal;
    out.push({ name, qty, price: opt.price, lineTotal });
  }
  return { lines: out, subtotal: Math.round(subtotal * 100) / 100, unpriced };
}

module.exports = { MENU, priceCart };
