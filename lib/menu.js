// China Eatery menu — single source of truth for the website and order pricing.
// Transcribed from the printed take-out menu (Grand Opening edition, Dec 2026).
// Prices are subject to change. Maine meal tax applies (not included in totals).

const one = (p) => [{ label: '', price: p }];
const sl = (s, l) => [{ label: 'Small', price: s }, { label: 'Large', price: l }];
const pc = (sn, s, ln, l) => [{ label: `${sn} pc`, price: s }, { label: `${ln} pc`, price: l }];

const HOT = 'Spicy';
const GF = 'Gluten free';
const POP = 'Popular';

const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// it(name, options, { tags, desc, num })
const it = (name, options, extra = {}) => ({ name, options, ...extra });

const RAW = [
  {
    id: 'appetizers', name: 'Appetizers', note: 'Crab rangoon is made with imitation crab meat.',
    items: [
      it('Crab Rangoon', pc(6, 7.55, 10, 11.95), { tags: [POP] }),
      it('Egg Rolls', pc(1, 3.25, 2, 6.25)),
      it('Spring Rolls', pc(1, 2.95, 2, 5.95)),
      it('Fried or Steamed Dumplings', pc(4, 8.95, 6, 11.5), { desc: 'Tell us fried or steamed in your notes.' }),
      it('Boneless Ribs', sl(9.95, 13.9)),
      it('Teriyaki Beef', pc(3, 8.5, 6, 14.5)),
      it('Teriyaki Chicken', pc(3, 8.25, 6, 14.25)),
      it('Double Teriyaki', [{ label: '6 pc', price: 14.5 }], { desc: 'Half beef, half chicken.' }),
      it('Fried Jumbo Shrimps', pc(4, 8.9, 6, 12.9)),
      it('Fried Chicken Fingers', pc(6, 7.5, 10, 12.9)),
      it('Fried Chicken Wings', pc(3, 8.25, 6, 13.95)),
      it('Scallion Pancake', one(7.5), { desc: 'Meatless.' }),
      it('Fried Crispy Wontons', sl(3.5, 5.5), { desc: 'Meatless.' }),
      it('French Fries', one(4.25)),
      it('Pu Pu Platter (for two)', [{ label: '', price: 27.95 }, { label: 'w/ pint pork fried rice', price: 28.95 }], { desc: 'Chicken fingers, teriyaki beef, egg rolls, fried shrimp, crab rangoon, fried wontons, boneless ribs, chicken wings.', tags: [POP] }),
      it('House Tidbits (for one)', [{ label: '', price: 14.5 }, { label: 'w/ ½ pint pork fried rice', price: 15.5 }], { desc: 'Chicken fingers, teriyaki beef, egg rolls, fried shrimp, crab rangoon, boneless ribs, chicken wings.' }),
    ],
  },
  {
    id: 'soup', name: 'Soup', note: '',
    items: [
      it('Hot & Sour Soup', sl(4.95, 8.5), { tags: [HOT] }),
      it('Egg Drop Soup', sl(4.95, 8.5)),
      it('Chinese Vegetable Soup', sl(4.95, 8.5)),
      it('Bean Curd with Vegetable Soup', sl(4.95, 8.5)),
      it('Chicken or Roast Pork Noodle Soup', sl(4.95, 8.5), { desc: 'Tell us chicken or roast pork in your notes.' }),
      it('Chicken or Roast Pork Rice Soup', sl(4.95, 8.5), { desc: 'Tell us chicken or roast pork in your notes.' }),
      it('Seafood Soup', one(13.5), { desc: 'Hot & sour, egg drop or vegetable style.' }),
      it('Wonton Soup', sl(5.5, 9.5)),
      it('Wonton with Noodle Soup', sl(5.5, 9.5)),
    ],
  },
  {
    id: 'fried-rice', name: 'Fried Rice', note: 'Any fried rice in subgum style, add $1.50.',
    items: [
      it('Roast Pork Fried Rice', sl(6.95, 9.95)),
      it('Chicken Fried Rice', sl(7.5, 10.95)),
      it('Beef Fried Rice', sl(7.95, 11.95)),
      it('Ham Fried Rice', sl(7.95, 11.95)),
      it('Shrimp Fried Rice', sl(7.95, 11.95)),
      it('House Fried Rice', sl(8.5, 12.95)),
      it('Pineapple Chicken Fried Rice', sl(8.5, 12.95), { tags: [HOT, GF] }),
      it('Mushroom Fried Rice', sl(7.5, 10.95)),
      it('Vegetable Fried Rice', sl(7.5, 10.95)),
      it('Plain Fried Rice', sl(6.95, 9.95)),
      it('White Rice', sl(3.5, 4.95)),
    ],
  },
  {
    id: 'lo-mein', name: 'Lo Mein', note: 'Soft noodles.',
    items: [
      it('Roast Pork Lo Mein', sl(7.45, 11.25)),
      it('Chicken Lo Mein', sl(7.45, 11.25)),
      it('Beef Lo Mein', sl(8.5, 12.75)),
      it('Shrimp Lo Mein', sl(8.5, 12.75)),
      it('House Lo Mein', one(13.25)),
      it('Vegetable Lo Mein', sl(7.45, 11.25)),
      it('Plain Lo Mein', sl(7.45, 11.25)),
    ],
  },
  {
    id: 'chow-mein', name: 'Chow Mein', note: 'Comes with dry noodle on the side. Any chow mein in Chicago or subgum style, add $1.00.',
    items: [
      it('Chicken Chow Mein', sl(7.45, 11.25), { tags: [GF] }),
      it('Fresh Pork Chow Mein', sl(7.45, 11.25), { tags: [GF] }),
      it('Beef Chow Mein', sl(7.95, 12.5), { tags: [GF] }),
      it('Shrimp Chow Mein', sl(7.95, 12.5), { tags: [GF] }),
      it('House Chow Mein', one(13.25)),
      it('Vegetable Chow Mein', sl(7.45, 11.25), { tags: [GF] }),
    ],
  },
  {
    id: 'chop-suey', name: 'Chop Suey', note: 'Any chop suey in Chicago or subgum style, add $1.00.',
    items: [
      it('Chicken Chop Suey', sl(7.45, 11.25), { tags: [GF] }),
      it('Fresh Pork Chop Suey', sl(7.45, 11.25), { tags: [GF] }),
      it('Beef Chop Suey', sl(7.95, 12.5), { tags: [GF] }),
      it('Shrimp Chop Suey', sl(7.95, 12.5), { tags: [GF] }),
      it('House Chop Suey', one(13.25)),
      it('Vegetable Chop Suey', sl(7.45, 11.25), { tags: [GF] }),
    ],
  },
  {
    id: 'chow-mei-fun', name: 'Chow Mei Fun', note: 'Thin rice noodle.',
    items: [
      it('Roast Pork Chow Mei Fun', one(11.95)),
      it('Chicken Chow Mei Fun', one(11.95)),
      it('Beef Chow Mei Fun', one(12.5)),
      it('Shrimp Chow Mei Fun', one(12.5)),
      it('House Chow Mei Fun', one(13.25)),
      it('Singapore Chow Mei Fun', one(13.25), { desc: 'With curry sauce.', tags: [HOT] }),
      it('Vegetable Chow Mei Fun', one(11.95)),
    ],
  },
  {
    id: 'chicken', name: 'Chicken', note: 'Served with steamed white rice.',
    items: [
      it('Chicken with Broccoli', one(12.95)),
      it('Chicken with String Beans', one(12.95)),
      it('Chicken with Black Bean Sauce', one(13.5)),
      it('Moo Goo Gai Pan', one(13.5), { tags: [GF] }),
      it('Chicken with Snow Pea Pods', one(13.5)),
      it('Cashew Chicken', one(13.95)),
      it('Orange Chicken', one(13.95), { tags: [POP, HOT] }),
      it("General Tso's Chicken", one(13.95), { tags: [POP, HOT] }),
      it('Sesame Chicken', one(13.95)),
      it('Kung Po Chicken Peanuts Szechuan Sauce', one(13.95), { tags: [HOT] }),
      it('Shredded Chicken in Spicy Garlic Sauce', one(13.95), { tags: [HOT] }),
      it('Garlic Chicken', one(13.5), { tags: [HOT] }),
      it('Hunan Chicken', one(13.5), { tags: [HOT] }),
      it('Chicken with Mixed Vegetables', one(13.5)),
    ],
  },
  {
    id: 'beef', name: 'Beef', note: 'Served with steamed white rice.',
    items: [
      it('Beef with Broccoli', one(13.95)),
      it('Beef with String Beans', one(13.95)),
      it('Beef with Black Bean Sauce', one(14.5)),
      it('Beef with Mixed Vegetables', one(14.5)),
      it('Pepper Steak with Onion', one(14.95)),
      it('Beef with Snow Pea Pods', one(14.95)),
      it('Beef with Mushrooms', one(14.95)),
      it('Beef with Mushroom and Snow Pea Pods', one(14.95)),
      it('Cashew Beef', one(14.95)),
      it('Kung Po Beef Peanuts in Szechuan Sauce', one(14.95), { tags: [HOT] }),
      it('Hunan Beef', one(14.5), { tags: [HOT] }),
      it('Garlic Beef', one(14.5), { tags: [HOT] }),
    ],
  },
  {
    id: 'seafood', name: 'Seafood', note: 'Served with steamed white rice.',
    items: [
      it('Shrimp with Broccoli', one(14.95)),
      it('Shrimp with String Beans', one(14.95)),
      it('Shrimp with Black Bean Sauce', one(15.5)),
      it('Shrimp with Snow Pea Pods', one(15.5)),
      it('Shrimp with Lobster Sauce', one(15.5)),
      it('Shrimp with Mixed Vegetable', one(15.5)),
      it('Cashew Shrimp', one(15.5)),
      it('Kung Po Shrimp', one(15.5), { tags: [HOT] }),
      it('Kung Po Scallops', one(16.5), { tags: [HOT] }),
      it('Hunan Scallops', one(16.5), { tags: [HOT] }),
      it('Garlic Scallops', one(16.5), { tags: [HOT] }),
      it('Cashew Scallops', one(16.5)),
      it('Garlic Shrimp', one(15.5), { tags: [HOT] }),
      it('Hunan Shrimp', one(15.5), { tags: [HOT] }),
    ],
  },
  {
    id: 'roast-pork', name: 'Roast Pork', note: 'Served with steamed white rice.',
    items: [
      it('Lobster Sauce', one(12.5), { desc: 'Ground pork in brown sauce.' }),
      it('Roast Pork with Broccoli', one(12.5)),
      it('Roast Pork with String Beans', one(12.5)),
      it('Roast Pork with Mixed Vegetables', one(12.95)),
      it('Roast Pork with Snow Pea Pods', one(12.95)),
      it('Roast Pork with Mushrooms', one(13.95)),
      it('Roast Pork with Mushrooms and Snow Pea Pods', one(13.95)),
      it('Roast Pork with Black Bean Sauce', one(13.95)),
      it('Kung Po Roast Pork with Peanuts in Szechuan Style', one(13.95), { tags: [HOT] }),
      it('Cashew Roast Pork', one(13.95)),
      it('Shredded Roast Pork in Spicy Szechuan Sauce', one(13.95), { tags: [HOT] }),
      it('Garlic Roast Pork', one(12.95), { tags: [HOT] }),
      it('Hunan Roast Pork', one(12.95), { tags: [HOT] }),
    ],
  },
  {
    id: 'egg-foo-young', name: 'Egg Foo Young', note: 'Served with steamed white rice.',
    items: [
      it('Roast Pork Egg Foo Young', one(12.45)),
      it('Chicken Egg Foo Young', one(12.45)),
      it('Beef Egg Foo Young', one(13.75)),
      it('Ham Egg Foo Young', one(13.75)),
      it('Shrimp Egg Foo Young', one(13.75)),
      it('House Egg Foo Young', one(14.45)),
      it('Vegetable Egg Foo Young', one(12.45)),
      it('Mushroom Egg Foo Young', one(12.45)),
    ],
  },
  {
    id: 'sweet-sour', name: 'Sweet & Sour', note: 'Served with steamed white rice. Sauce on the side.',
    items: [
      it('Sweet & Sour Pork', one(13.9)),
      it('Sweet & Sour Chicken Fingers', one(13.9)),
      it('Sweet & Sour Shrimp', one(15.5)),
      it('House Sweet & Sour', one(15.5), { desc: 'Shrimp, pork & chicken.' }),
      it('Sweet & Sour Wonton', one(8.5)),
    ],
  },
  {
    id: 'moo-shu', name: 'Moo Shu', note: 'Served with 5 pancakes & steamed white rice.',
    items: [
      it('Moo Shu Roast Pork', one(13.9)),
      it('Moo Shu Chicken', one(13.9)),
      it('Moo Shu Beef', one(14.95)),
      it('Moo Shu Shrimp', one(14.95)),
      it('Moo Shu Vegetable', one(13.9)),
    ],
  },
  {
    id: 'vegetarian', name: 'Vegetarian', note: 'Served with steamed white rice.',
    items: [
      it('Steamed Broccoli', sl(6.75, 10.95)),
      it('Sautéed Mixed Vegetables', one(11.95)),
      it('Sautéed String Beans', one(11.95)),
      it('Sautéed Snow Pea Pods', one(12.95)),
      it('Broccoli with Bean Curd', one(12.95)),
      it('String Beans with Bean Curd', one(12.95)),
      it('Bean Sprouts in Garlic Sauce', one(11.95), { tags: [HOT] }),
      it('Broccoli in Garlic Sauce', one(11.95), { tags: [HOT] }),
      it('Kung Po Bean Curd with Peanuts', one(12.95), { tags: [HOT] }),
      it("Buddha's Delight", one(12.95)),
      it('Ma Po Tofu', one(12.95), { tags: [HOT] }),
      it("General Tso's Bean Curd", one(12.95), { tags: [HOT] }),
      it('Orange Bean Curd', one(12.95), { tags: [HOT] }),
      it('Sesame Bean Curd', one(12.95)),
    ],
  },
  {
    id: 'thai', name: 'Thai Dishes', note: 'Thai curry is served with steamed white rice.',
    items: [
      it('Pad Thai', [{ label: 'Chicken', price: 13.5 }, { label: 'Shrimp', price: 15.5 }, { label: 'Beef', price: 14.5 }, { label: 'Vegetable', price: 12.5 }], { tags: [HOT] }),
      it('Thai Curry', [{ label: 'Chicken', price: 14.5 }, { label: 'Shrimp', price: 15.5 }, { label: 'Beef', price: 14.95 }, { label: 'Vegetable', price: 13.5 }], { tags: [HOT] }),
    ],
  },
  {
    id: 'chef-specials', name: "Chef's Specials", note: '',
    items: [
      it('Four Happiness', one(18.45), { desc: 'Spring chicken, shrimp, beef and barbecued pork with choice vegetables.' }),
      it('Seafood Delight', one(20.25), { desc: 'Fresh scallops, shrimp and sautéed vegetables in a delicious white sauce.', tags: [GF] }),
      it('Double Wonder', one(18.75), { desc: 'Jumbo shrimp and spring white meat chicken sautéed with choice vegetables in a delicious sauce.' }),
      it('Scallop Beef', one(19.95), { desc: "Tender beef and scallops blended in our chef's special sauce with garden vegetables." }),
      it("Chef's General Tso's Chicken", one(13.95), { desc: 'Chunks of chicken in tasty house special sauce.', tags: [HOT] }),
      it('Ho Yu Gai Poo', one(17.45), { desc: 'Golden chicken fingers served with jumbo shrimp, ham and beef with choice vegetables.' }),
      it('Cashew Shrimp & Chicken', one(16.95), { desc: "Jumbo shrimp and chicken sautéed with chef's selected garden vegetables in a delicious Szechuan sauce.", tags: [HOT] }),
      it('Seven Stars Around the Moon', one(29.5), { desc: 'Fresh young chicken, beef and shrimp sautéed with fresh vegetables, with golden fried shrimp and crab rangoons on the side, served with house fried rice.' }),
    ],
  },
  {
    id: 'combos', name: 'Dinner Combinations', note: 'Served all day. All served with roast pork fried rice and an egg roll, plus your choice of egg drop, hot & sour or vegetable soup (tell us in your notes).',
    items: [
      it('Chicken or Pork Chow Mein', one(12.9), { num: 'C1' }),
      it('Beef or Shrimp Chow Mein', one(12.9), { num: 'C2' }),
      it('Shrimp with Lobster Sauce', one(12.9), { num: 'C3' }),
      it('Boneless Ribs, Chicken Wings & Fingers', one(12.9), { num: 'C4' }),
      it('Teriyaki Beef, Boneless Ribs & Fingers', one(12.9), { num: 'C4a' }),
      it('Lo Mein (Pork, Chicken, Shrimp or Beef)', one(12.9), { num: 'C5' }),
      it('Sweet & Sour Chicken', one(12.9), { num: 'C6' }),
      it('Pepper Steak with Onion', one(12.9), { num: 'C7' }),
      it('Beef with Broccoli', one(12.9), { num: 'C8' }),
      it('Chicken with Broccoli', one(12.9), { num: 'C9' }),
      it('Moo Goo Gai Pan', one(12.9), { num: 'C10' }),
      it('Cashew Chicken', one(12.9), { num: 'C11' }),
      it('Sesame Chicken', one(12.9), { num: 'C12' }),
      it("Buddha's Delight", one(12.9), { num: 'C13' }),
      it('Kung Po Chicken Szechuan Style', one(12.9), { num: 'C14', tags: [HOT] }),
      it('Hunan Chicken', one(12.9), { num: 'C15', tags: [HOT] }),
      it('Orange Chicken', one(12.9), { num: 'C16', tags: [HOT] }),
      it('Shredded Chicken with Garlic Sauce', one(12.9), { num: 'C17', tags: [HOT] }),
      it("General Tso's Chicken", one(12.9), { num: 'C18', tags: [HOT] }),
      it('Singapore Chow Mei Fun', one(12.9), { num: 'C19', tags: [HOT] }),
      it('Hunan Beef', one(12.9), { num: 'C20', tags: [HOT] }),
      it('Crab Rangoon, Fingers', one(12.9), { num: 'C21' }),
      it('Teriyaki Beef, Crab Rangoons', one(12.9), { num: 'C22' }),
      it('Beef Teriyaki, Chicken Teriyaki, Chicken Wings, Boneless Ribs', one(14.9), { num: 'C23' }),
      it('Beef Teriyaki, Chicken Fingers, Crab Rangoons, Boneless Ribs', one(14.9), { num: 'C24' }),
      it('Boneless Ribs, Crab Rangoons, Beef Teriyaki', one(12.9), { num: 'C25' }),
    ],
  },
  {
    id: 'family', name: 'Family Dinners', note: "Served with boneless ribs, chicken wings, chicken fingers, egg rolls, crab rangoon and roast pork fried rice, plus your choice of egg drop, hot & sour or vegetable soup. Pick your entrée(s) in the notes: General Tso's Chicken, Pepper Steak with Onion, Beef with Broccoli, Kung Po Chicken, Chicken Chop Suey or Orange Chicken.",
    items: [
      it('Dinner for 2', one(36.95), { desc: 'Choose 1 entrée.' }),
      it('Dinner for 3', one(52.95), { desc: 'Choose 2 entrées.' }),
    ],
  },
  {
    id: 'lunch', name: 'Lunch Menu', note: 'Served 11:00am – 4:00pm. All served with pork fried rice. L7–L23 include ONE appetizer: egg roll, chicken fingers, boneless ribs, crab rangoons or chicken teriyaki (chicken wings or beef teriyaki $1.95 extra). Tell us your pick in the notes.',
    items: [
      it('Crab Rangoon, Chicken Fingers', one(10.75), { num: 'L1' }),
      it('Beef Teriyaki, Crab Rangoon', one(10.75), { num: 'L2' }),
      it('Chicken or Pork Chow Mein with Egg Roll', one(10.75), { num: 'L3' }),
      it('Beef or Shrimp Chow Mein with Egg Roll', one(10.75), { num: 'L4' }),
      it('Lobster Sauce with Egg Roll', one(10.75), { num: 'L5' }),
      it('Egg Roll, Chicken Wings & Chicken Fingers', one(11.0), { num: 'L6', desc: 'Or boneless ribs, teriyaki beef, teriyaki chicken or crab rangoon.' }),
      it('Lo Mein (Pork, Chicken, Shrimp or Beef)', one(10.75), { num: 'L7' }),
      it('Sweet & Sour Chicken', one(10.75), { num: 'L8' }),
      it('Pepper Steak with Onion', one(10.75), { num: 'L9' }),
      it('Beef with Broccoli', one(10.75), { num: 'L10' }),
      it('Chicken with Broccoli', one(10.75), { num: 'L11' }),
      it('Moo Goo Gai Pan', one(10.75), { num: 'L12' }),
      it('Cashew Chicken', one(10.75), { num: 'L13' }),
      it('Sesame Chicken', one(10.75), { num: 'L14' }),
      it("Buddha's Delight", one(10.75), { num: 'L15' }),
      it('Kung Po Chicken Szechuan Style', one(10.75), { num: 'L16', tags: [HOT] }),
      it('Hunan Chicken', one(10.75), { num: 'L17', tags: [HOT] }),
      it('Orange Chicken', one(10.75), { num: 'L18', tags: [HOT] }),
      it('Shredded Chicken with Garlic Sauce', one(10.75), { num: 'L19', tags: [HOT] }),
      it("General Tso's Chicken", one(10.75), { num: 'L20', tags: [HOT] }),
      it('Broccoli with Garlic Sauce', one(10.75), { num: 'L21', tags: [HOT] }),
      it('Hunan Beef', one(10.75), { num: 'L22', tags: [HOT] }),
      it('Singapore Chow Mei Fun', one(10.75), { num: 'L23', tags: [HOT] }),
    ],
  },
  {
    id: 'kids', name: "Super Kid's Favorite", note: 'Each comes with fried rice or french fries (tell us which in your notes).',
    items: [
      it('Crab Rangoon', one(6.95), { num: 'Key 1' }),
      it('Chicken Fingers', one(6.95), { num: 'Key 2' }),
      it('Chicken Wings', one(7.95), { num: 'Key 3' }),
      it('Crab Rangoon, Beef Teriyaki', one(7.95), { num: 'Key 4' }),
    ],
  },
  {
    id: 'party', name: 'Party Trays', note: '',
    items: [
      it('Large Party Tray (for 10)', one(135), { desc: 'Egg roll, chicken wing, chicken finger, crab rangoon, boneless ribs, beef teriyaki, chicken teriyaki, fried wontons, 2 large pork fried rice.' }),
      it('Small Party Tray (for 5)', one(75), { desc: 'Egg roll, chicken wing, chicken finger, crab rangoon, boneless ribs, beef teriyaki, chicken teriyaki, fried wontons, large pork fried rice.' }),
    ],
  },
];

// Stable ids: <category>-<item name>
const MENU = RAW.map((cat) => ({
  ...cat,
  items: cat.items.map((item) => ({ id: `${cat.id}-${slug(item.name)}`, tags: [], desc: '', ...item })),
}));

const index = new Map();
for (const cat of MENU) {
  for (const item of cat.items) {
    if (index.has(item.id)) throw new Error(`Duplicate menu id ${item.id}`);
    index.set(item.id, item);
  }
}

function lineName(item, opt) {
  const base = item.num ? `${item.num}. ${item.name}` : item.name;
  return opt.label ? `${base} (${opt.label})` : base;
}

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
    const lineTotal = opt.price == null ? null : Math.round(opt.price * qty * 100) / 100;
    if (lineTotal == null) unpriced += qty;
    else subtotal += lineTotal;
    out.push({ name: lineName(item, opt), qty, price: opt.price, lineTotal });
  }
  return { lines: out, subtotal: Math.round(subtotal * 100) / 100, unpriced };
}

module.exports = { MENU, priceCart };
