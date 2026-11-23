(function () {
  'use strict';
  const STATUSES = {
    orders: ['new', 'confirmed', 'ready', 'picked-up', 'cancelled'],
    messages: ['new', 'replied', 'closed'],
  };
  let view = 'orders';
  let filter = 'all';
  const data = { orders: [], messages: [] };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const when = (s) => new Date(s.replace(' ', 'T') + 'Z').toLocaleString('en-US', { timeZone: 'America/New_York', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

  async function api(url, opts = {}) {
    const r = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opts });
    if (r.status === 401) { location.href = '/admin/login'; throw new Error('signed out'); }
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Request failed');
    return r.json();
  }

  async function load() {
    const [o, m] = await Promise.all([api('/admin/api/orders'), api('/admin/api/messages')]);
    data.orders = o; data.messages = m;
    document.getElementById('newOrders').textContent = o.filter((x) => x.status === 'new').length;
    document.getElementById('newMsgs').textContent = m.filter((x) => x.status === 'new').length;
    render();
  }

  function render() {
    const f = document.getElementById('filters');
    f.innerHTML = ['all'].concat(STATUSES[view]).map((s) => `<button type="button" data-filter="${s}" class="${s === filter ? 'on' : ''}">${s}</button>`).join('');
    const rows = data[view].filter((r) => filter === 'all' || r.status === filter);
    const list = document.getElementById('list');
    if (!rows.length) { list.innerHTML = `<p class="empty">Nothing here yet.</p>`; return; }
    list.innerHTML = rows.map((r) => (view === 'orders' ? orderCard(r) : msgCard(r))).join('');
  }

  const statusSel = (r) => `<select data-status-id="${r.id}" aria-label="Status">${STATUSES[view].map((s) => `<option ${s === r.status ? 'selected' : ''}>${s}</option>`).join('')}</select>`;

  function orderCard(r) {
    return `<article class="card" data-status="${esc(r.status)}">
      <h3><span>#${r.id} · ${esc(r.name)}</span><span>${esc(r.pickup)}</span></h3>
      <div class="meta"><a href="tel:${esc(r.phone)}">${esc(r.phone)}</a>${r.email ? ' · ' + esc(r.email) : ''} · ${when(r.created_at)}</div>
      <ul>${r.items.map((l) => `<li>${l.qty} × ${esc(l.name)} ${l.lineTotal == null ? '<em>(price at pickup)</em>' : '— $' + l.lineTotal.toFixed(2)}</li>`).join('')}</ul>
      <div class="total">Subtotal: $${Number(r.subtotal).toFixed(2)}${r.unpriced ? ` + ${r.unpriced} item(s) to price` : ''}</div>
      ${r.notes ? `<div class="notes">${esc(r.notes)}</div>` : ''}
      <div class="actions">${statusSel(r)}<button class="del" type="button" data-del="${r.id}">Delete</button></div>
    </article>`;
  }

  function msgCard(r) {
    return `<article class="card" data-status="${esc(r.status)}">
      <h3><span>${esc(r.name)}</span><span>${esc(r.topic)}</span></h3>
      <div class="meta">${r.phone ? `<a href="tel:${esc(r.phone)}">${esc(r.phone)}</a> · ` : ''}${r.email ? `<a href="mailto:${esc(r.email)}">${esc(r.email)}</a> · ` : ''}${when(r.created_at)}</div>
      <div class="notes">${esc(r.message)}</div>
      <div class="actions">${statusSel(r)}<button class="del" type="button" data-del="${r.id}">Delete</button></div>
    </article>`;
  }

  document.addEventListener('click', async (e) => {
    const t = e.target.closest('[data-view]');
    if (t) {
      view = t.dataset.view; filter = 'all';
      document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('on', b === t));
      render(); return;
    }
    const fb = e.target.closest('[data-filter]');
    if (fb) { filter = fb.dataset.filter; render(); return; }
    const del = e.target.closest('[data-del]');
    if (del) {
      if (!confirm('Delete this for good? Use this for spam or test entries.')) return;
      await api(`/admin/api/${view}/${del.dataset.del}`, { method: 'DELETE' });
      load();
    }
  });

  document.addEventListener('change', async (e) => {
    const s = e.target.closest('[data-status-id]');
    if (!s) return;
    await api(`/admin/api/${view}/${s.dataset.statusId}`, { method: 'PATCH', body: JSON.stringify({ status: s.value }) });
    load();
  });

  document.getElementById('refresh').addEventListener('click', load);
  document.getElementById('logout').addEventListener('click', async () => {
    await fetch('/admin/logout', { method: 'POST' });
    location.href = '/admin/login';
  });

  load();
  setInterval(load, 30000); // new orders show up on their own
})();
