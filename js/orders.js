/* ─── Orders Table Page ──────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  updateOrderStats();

  TableEngine({
    data: ALL_ORDERS,
    containerId: 'orders-table',
    searchFields: ['id', 'customer', 'product'],
    filterKey: 'status',
    filterEl: document.getElementById('status-filter'),
    renderRow,
    perPage: 10,
  });
});

function updateOrderStats() {
  const total   = ALL_ORDERS.length;
  const revenue = ALL_ORDERS.filter(o => o.status === 'Paid').reduce((s, o) => s + o.amount, 0);
  const paid    = ALL_ORDERS.filter(o => o.status === 'Paid').length;
  const avgVal  = paid > 0 ? Math.round(revenue / paid) : 0;
  const pending = ALL_ORDERS.filter(o => o.status === 'Pending').length;

  const el = (id) => document.getElementById(id);
  if (el('stat-orders'))  el('stat-orders').textContent  = total;
  if (el('stat-revenue')) el('stat-revenue').textContent = '$' + revenue.toLocaleString();
  if (el('stat-avg'))     el('stat-avg').textContent     = '$' + avgVal.toLocaleString();
  if (el('stat-pending')) el('stat-pending').textContent = pending;
}

function statusBadge(status) {
  const map = { Paid:'paid', Pending:'pending', Failed:'failed', Refunded:'refunded' };
  const cls = map[status] || 'pending';
  return `<span class="badge badge-${cls}"><span class="badge-dot"></span>${status}</span>`;
}

function productIcon(product) {
  const map = {
    'Starter Plan':   { icon: 'zap',          color: 'rgba(0,212,255,0.15)',   text: 'var(--accent-cyan)' },
    'Pro Plan':       { icon: 'star',          color: 'rgba(108,99,255,0.15)',  text: 'var(--accent-purple)' },
    'Enterprise Plan':{ icon: 'building-2',    color: 'rgba(0,212,170,0.12)',   text: 'var(--accent-green)' },
    'Team Plan':      { icon: 'users',         color: 'rgba(255,165,2,0.12)',   text: 'var(--accent-orange)' },
    'Business Plan':  { icon: 'briefcase',     color: 'rgba(255,107,157,0.12)', text: '#ff6b9d' },
  };
  const p = map[product] || { icon:'package', color:'rgba(255,255,255,0.06)', text:'var(--text-secondary)' };
  return `<div style="display:flex;align-items:center;gap:8px">
    <div style="width:28px;height:28px;border-radius:6px;background:${p.color};display:flex;align-items:center;justify-content:center;color:${p.text};flex-shrink:0">
      <svg data-lucide="${p.icon}" style="width:14px;height:14px"></svg>
    </div>
    <span style="font-size:0.855rem;font-weight:500">${product}</span>
  </div>`;
}

function renderRow(order) {
  return `
    <tr>
      <td><span class="order-id">${order.id}</span></td>
      <td>${productIcon(order.product)}</td>
      <td>
        <div style="font-size:0.855rem;font-weight:500">${order.customer}</div>
        <div style="font-size:0.75rem;color:var(--text-secondary)">${order.seats} seat${order.seats > 1 ? 's' : ''}</div>
      </td>
      <td><span class="amount">$${order.amount.toLocaleString()}</span></td>
      <td>${statusBadge(order.status)}</td>
      <td style="color:var(--text-secondary);font-size:0.83rem">${order.date}</td>
      <td>
        <div class="actions-cell">
          <button class="btn-icon" title="View order"><svg data-lucide="eye"></svg></button>
          <button class="btn-icon" title="Download invoice"><svg data-lucide="download"></svg></button>
        </div>
      </td>
    </tr>
  `;
}
