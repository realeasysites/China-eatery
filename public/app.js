(function () {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const money = (n) => '$' + n.toFixed(2);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Hours (edit here if the owner changes them) ----------
  // 0 = Sunday. [openHour, closeHour] in 24h; null = closed that day.
  const HOURS = { 0: [11, 22], 1: [11, 22], 2: [11, 22], 3: [11, 22], 4: [11, 22], 5: [11, 22], 6: [11, 22] };
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const fmtH = (h) => { const m = Math.round((h % 1) * 60); const hr = Math.floor(h); const s = hr >= 12 ? 'pm' : 'am'; const h12 = hr % 12 || 12; return h12 + (m ? ':' + String(m).padStart(2, '0') : '') + s; };

  function maineNow() {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    const get = (t) => (parts.find((p) => p.type === t) || {}).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    const h = Number(get('hour')) % 24;
    return { day, time: h + Number(get('minute')) / 60 };
  }

  function renderHours() {
    const now = maineNow();
    const today = HOURS[now.day];
    const open = today && now.time >= today[0] && now.time < today[1];
    let text;
    if (open) text = `Open now · until ${fmtH(today[1])}`;
    else if (today && now.time < today[0]) text = `Closed · opens at ${fmtH(today[0])}`;
    else {
      let d = (now.day + 1) % 7, n = 0;
      while (!HOURS[d] && n < 7) { d = (d + 1) % 7; n++; }
      text = HOURS[d] ? `Closed · opens ${d === (now.day + 1) % 7 ? 'tomorrow' : DAYS[d]} at ${fmtH(HOURS[d][0])}` : 'Closed';
    }
    $('#openStatus').textContent = text;
    $('.ribbon').classList.toggle('is-closed', !open);
    const ts = $('#ticketStatus');
    ts.textContent = open ? 'Open now' : 'Closed right now';
    ts.className = open ? 'open' : 'closed';
    $('#ticketDay').textContent = DAYS[now.day].toUpperCase();

    $('#hoursBody').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
      const h = HOURS[d];
      return `<tr class="${d === now.day ? 'today' : ''}"><td>${DAYS[d]}</td><td>${h ? fmtH(h[0]) + ' – ' + fmtH(h[1]) : 'Closed'}</td></tr>`;
    }).join('');

    // Pickup times: ASAP + 15-minute slots for the rest of today
    const sel = $('#pickupSel');
    const opts = [];
    if (open) opts.push('ASAP (about 20 min)');
    if (today) {
      let t = Math.max(today[0], Math.ceil((now.time + 0.33) * 4) / 4);
      for (; t <= today[1] - 0.25; t += 0.25) opts.push('Today ' + fmtH(t));
    }
    if (!opts.length) opts.push('Next time you\'re open (we\'ll call)');
    const prev = sel.value;
    sel.innerHTML = opts.map((o) => `<option>${esc(o)}</option>`).join('');
    if (prev && opts.includes(prev)) sel.value = prev;
  }

  // ---------- Photo slots ----------
  function loadPhotos(root = document) {
    root.querySelectorAll('.ph[data-img]').forEach((el) => {
      if (el.dataset.loaded) return;
      el.dataset.loaded = '1';
      const img = new Image();
      img.onload = () => { el.style.backgroundImage = `url("${el.dataset.img}")`; el.classList.add('has-img'); };
      img.src = el.dataset.img;
    });
  }

  // ---------- Menu + bag ----------
  let MENU = [];
  const items = new Map();
  let bag = [];
  try { bag = JSON.parse(sessionStorage.getItem('ce_bag') || '[]'); } catch (e) { bag = []; }
  const saveBag = () => { try { sessionStorage.setItem('ce_bag', JSON.stringify(bag)); } catch (e) { /* ignore */ } };

  function optButtons(item) {
    return item.options.map((o, i) => `
      <button class="opt-btn" type="button" data-add="${item.id}" data-opt="${i}" aria-label="Add ${esc(item.name)}${o.label ? ' ' + esc(o.label) : ''} to order">
        ${o.label ? `<small>${esc(o.label)}</small>` : ''}${o.price == null ? 'Ask' : money(o.price)}<span class="plus" aria-hidden="true">+</span>
      </button>`).join('');
  }

  function renderMenu() {
    $('#menuTabs').innerHTML = MENU.map((c, i) => `<button class="tab" role="tab" type="button" aria-selected="${i === 0}" data-cat="${c.id}">${esc(c.name)}</button>`).join('');
    $('#menuBody').innerHTML = MENU.map((c) => `
      <div class="cat" id="cat-${c.id}">
        <h3>${esc(c.name)}</h3>
        ${c.note ? `<p class="cat__note">${esc(c.note)}</p>` : ''}
        ${c.items.map((it) => `
          <div class="item">
            <div class="item__name">${esc(it.name)}${it.tag ? `<span class="item__tag">${esc(it.tag)}</span>` : ''}<span class="lead"></span></div>
            ${it.desc ? `<p class="item__desc">${esc(it.desc)}</p>` : ''}
            <div class="item__opts">${optButtons(it)}</div>
          </div>`).join('')}
      </div>`).join('');

    const favs = (MENU.find((c) => c.id === 'favorites') || { items: [] }).items
      .concat(['egg-roll', 'crab-rangoon'].map((id) => items.get(id)).filter(Boolean))
      .slice(0, 4);
    $('#favsRow').innerHTML = favs.map((it) => `
      <article class="fav">
        <div class="fav__img ph" data-img="/img/${it.photo || it.id}.jpg" data-label="Photo: ${esc(it.name)}">${it.tag ? `<span class="fav__tag">${esc(it.tag)}</span>` : ''}</div>
        <div class="fav__body">
          <h3>${esc(it.name)}</h3>
          <p>${esc(it.desc)}</p>
          <button class="fav__add" type="button" data-add="${it.id}" data-opt="0">+ Add to order</button>
        </div>
      </article>`).join('');
    loadPhotos();
  }

  function addToBag(id, opt) {
    const item = items.get(id);
    if (!item) return;
    const o = item.options[opt];
    const existing = bag.find((l) => l.id === id && l.option === opt);
    if (existing) existing.qty = Math.min(50, existing.qty + 1);
    else bag.push({ id, option: opt, qty: 1, name: o.label ? `${item.name} (${o.label})` : item.name, price: o.price });
    saveBag();
    renderBag();
  }

  function renderBag() {
    const list = $('#bagList');
    let total = 0, unpriced = 0, count = 0;
    if (!bag.length) {
      list.innerHTML = '<li class="bag__empty">Your bag is empty. Add a few favorites from the menu.</li>';
    } else {
      list.innerHTML = bag.map((l, i) => {
        count += l.qty;
        if (l.price == null) unpriced += l.qty; else total += l.price * l.qty;
        return `<li class="bag__line">
          <span>${esc(l.name)}</span>
          <span class="lt">${l.price == null ? 'Ask' : money(l.price * l.qty)}</span>
          <span class="qty"><button type="button" data-dec="${i}" aria-label="Remove one ${esc(l.name)}">−</button>${l.qty}<button type="button" data-inc="${i}" aria-label="Add one ${esc(l.name)}">+</button></span>
        </li>`;
      }).join('');
    }
    $('#bagTotal').textContent = money(total) + (unpriced ? '+' : '');
    const note = $('#bagNote');
    note.hidden = !unpriced;
    note.textContent = unpriced ? `${unpriced} item${unpriced > 1 ? 's' : ''} priced at pickup.` : '';
    $('#bagCount').textContent = count;
    $('#bagFabTotal').textContent = money(total) + (unpriced ? '+' : '');
    $('#bagFab').classList.toggle('hidden', count === 0 && !$('#bag').classList.contains('open'));
  }

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      addToBag(add.dataset.add, Number(add.dataset.opt) || 0);
      add.classList.add('added');
      setTimeout(() => add.classList.remove('added'), 700);
      return;
    }
    const inc = e.target.closest('[data-inc]');
    if (inc) { const l = bag[Number(inc.dataset.inc)]; l.qty = Math.min(50, l.qty + 1); saveBag(); renderBag(); return; }
    const dec = e.target.closest('[data-dec]');
    if (dec) { const i = Number(dec.dataset.dec); bag[i].qty -= 1; if (bag[i].qty <= 0) bag.splice(i, 1); saveBag(); renderBag(); return; }
    const tab = e.target.closest('.tab');
    if (tab) {
      document.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      const target = document.getElementById('cat-' + tab.dataset.cat);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  $('#bagFab').addEventListener('click', () => { $('#bag').classList.add('open'); $('#bagFab').classList.add('hidden'); });
  $('#bagClose').addEventListener('click', () => { $('#bag').classList.remove('open'); renderBag(); });

  // ---------- Forms ----------
  async function postJSON(url, data) {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(body.error || 'Something went wrong. Please call us at 207-934-2888.');
    return body;
  }

  $('#orderForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('#orderMsg');
    msg.className = 'form-msg';
    if (!bag.length) { msg.textContent = 'Add something from the menu first.'; msg.classList.add('err'); return; }
    const data = Object.fromEntries(new FormData(f));
    data.items = bag.map((l) => ({ id: l.id, option: l.option, qty: l.qty }));
    const btn = $('#orderBtn');
    btn.disabled = true; btn.textContent = 'Sending…';
    try {
      const res = await postJSON('/api/orders', data);
      bag = []; saveBag(); renderBag(); f.reset(); renderHours();
      msg.textContent = `Got it! Order #${res.id || ''} is in. We'll call you shortly to confirm.`;
      msg.classList.add('ok');
    } catch (err) {
      msg.textContent = err.message; msg.classList.add('err');
    } finally {
      btn.disabled = false; btn.textContent = 'Send my pickup order';
    }
  });

  $('#msgForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = $('#msgMsg');
    msg.className = 'form-msg';
    try {
      await postJSON('/api/messages', Object.fromEntries(new FormData(f)));
      f.reset();
      msg.textContent = 'Thanks! We got your message and will be in touch.';
      msg.classList.add('ok');
    } catch (err) {
      msg.textContent = err.message; msg.classList.add('err');
    }
  });

  // ---------- Init ----------
  $('#yr').textContent = new Date().getFullYear();
  renderHours();
  setInterval(renderHours, 60 * 1000);
  loadPhotos();
  fetch('/api/menu').then((r) => r.json()).then((m) => {
    MENU = m;
    MENU.forEach((c) => c.items.forEach((it) => items.set(it.id, it)));
    bag = bag.filter((l) => items.has(l.id));
    renderMenu();
    renderBag();
  }).catch(() => {
    $('#menuBody').innerHTML = '<p>Menu is loading slowly. Call us at <a href="tel:+12079342888">207-934-2888</a> to order.</p>';
  });
})();
