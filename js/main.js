/* ─── NexusPanel — Shared UI ─────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Init Lucide icons
  if (window.lucide) lucide.createIcons();

  initSidebar();
  initNotifications();
  initUserDropdown();
  initTopbarSearch();
  setActivePage();
  animateCounters();
});

/* ── Sidebar ──────────────────────────────────────────────────── */
function initSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const collapseBtn = document.getElementById('sidebar-collapse');
  const overlay  = document.getElementById('sidebar-overlay');
  const hamburger = document.getElementById('topbar-hamburger');

  if (!sidebar) return;

  // Restore collapsed state
  if (localStorage.getItem('sidebar-collapsed') === 'true') {
    sidebar.classList.add('collapsed');
    updateCollapseIcon(sidebar);
  }

  collapseBtn?.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
    localStorage.setItem('sidebar-collapsed', sidebar.classList.contains('collapsed'));
    updateCollapseIcon(sidebar);
  });

  hamburger?.addEventListener('click', () => {
    sidebar.classList.toggle('mobile-open');
    overlay?.classList.toggle('active');
  });

  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('mobile-open');
    overlay.classList.remove('active');
  });
}

function updateCollapseIcon(sidebar) {
  const icon = sidebar.querySelector('#collapse-icon');
  if (!icon) return;
  icon.setAttribute('data-lucide', sidebar.classList.contains('collapsed') ? 'chevron-right' : 'chevron-left');
  if (window.lucide) lucide.createIcons();
}

/* ── Active page link ─────────────────────────────────────────── */
function setActivePage() {
  const links = document.querySelectorAll('.nav-link[data-page]');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const page = link.getAttribute('data-page');
    if (current === page || (current === '' && page === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ── Notification dropdown ────────────────────────────────────── */
function initNotifications() {
  const btn   = document.getElementById('notif-btn');
  const panel = document.getElementById('notif-dropdown');
  if (!btn || !panel) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
    document.getElementById('user-dropdown')?.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== btn) {
      panel.classList.remove('open');
    }
  });
}

/* ── User dropdown ────────────────────────────────────────────── */
function initUserDropdown() {
  const btn   = document.getElementById('user-menu-btn');
  const panel = document.getElementById('user-dropdown');
  if (!btn || !panel) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
    document.getElementById('notif-dropdown')?.classList.remove('open');
  });

  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== btn) {
      panel.classList.remove('open');
    }
  });
}

/* ── Topbar global search → delegates to page search ─────────── */
function initTopbarSearch() {
  const topbarInput = document.getElementById('topbar-search-input');
  if (!topbarInput) return;
  topbarInput.addEventListener('input', () => {
    const tableSearch = document.getElementById('table-search');
    if (tableSearch) {
      tableSearch.value = topbarInput.value;
      tableSearch.dispatchEvent(new Event('input'));
    }
  });
}

/* ── KPI animated counter ─────────────────────────────────────── */
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(el => {
    const target  = parseFloat(el.getAttribute('data-count'));
    const prefix  = el.getAttribute('data-prefix') || '';
    const suffix  = el.getAttribute('data-suffix') || '';
    const isFloat = el.getAttribute('data-float') === 'true';
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = target * ease;
      el.textContent = prefix + formatNum(current, isFloat) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function formatNum(n, isFloat) {
  if (isFloat) return n.toFixed(1);
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return Math.round(n / 100) / 10 + 'K';
  return Math.round(n).toLocaleString();
}

/* ── Date range button toggle (analytics page) ───────────────── */
function initDateRange() {
  const btns = document.querySelectorAll('.date-range-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* ── Generic table engine ─────────────────────────────────────── */
function TableEngine({ data, columns, renderRow, containerId, searchFields, filterKey, filterEl, perPage = 10 }) {
  let filtered   = [...data];
  let sortCol    = null;
  let sortDir    = 'asc';
  let currentPage = 1;
  let searchTerm  = '';
  let filterVal   = '';

  const container = document.getElementById(containerId);
  if (!container) return;

  const tbody      = container.querySelector('tbody');
  const countEl    = container.closest('.table-wrapper')?.querySelector('.table-count');
  const pagination = container.closest('.table-wrapper')?.querySelector('.pagination') ||
                     container.closest('.table-section')?.querySelector('.pagination');
  const searchEl   = document.getElementById('table-search');
  const paginationInfo = pagination?.querySelector('.pagination-info');
  const paginationControls = pagination?.querySelector('.pagination-controls');

  function applyFilters() {
    filtered = data.filter(row => {
      const matchSearch = !searchTerm || searchFields.some(f => {
        const val = String(row[f] || '').toLowerCase();
        return val.includes(searchTerm.toLowerCase());
      });
      const matchFilter = !filterVal || row[filterKey] === filterVal;
      return matchSearch && matchFilter;
    });
  }

  function applySort() {
    if (!sortCol) return;
    filtered.sort((a, b) => {
      let av = a[sortCol]; let bv = b[sortCol];
      if (typeof av === 'string') av = av.toLowerCase();
      if (typeof bv === 'string') bv = bv.toLowerCase();
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ?  1 : -1;
      return 0;
    });
  }

  function render() {
    const total = filtered.length;
    const pages = Math.ceil(total / perPage);
    currentPage = Math.min(currentPage, pages || 1);
    const start = (currentPage - 1) * perPage;
    const slice = filtered.slice(start, start + perPage);

    if (countEl) countEl.textContent = `${total} records`;

    tbody.innerHTML = slice.length === 0
      ? `<tr><td colspan="${columns.length + 1}" class="empty-state"><svg data-lucide="search-x"></svg><p>No results found</p></td></tr>`
      : slice.map(row => renderRow(row)).join('');

    if (window.lucide) lucide.createIcons();

    // Pagination info
    if (paginationInfo) {
      paginationInfo.textContent = total === 0
        ? 'No results'
        : `Showing ${start + 1}–${Math.min(start + perPage, total)} of ${total}`;
    }
    renderPaginationControls(pages);
  }

  function renderPaginationControls(pages) {
    if (!paginationControls) return;
    let html = `<button class="page-btn" onclick="__tableEngine_${containerId}.goPage(${currentPage - 1})" ${currentPage <= 1 ? 'disabled' : ''}><svg data-lucide="chevron-left"></svg></button>`;
    const range = getPageRange(currentPage, pages);
    range.forEach(p => {
      if (p === '…') {
        html += `<span class="page-btn" style="cursor:default">…</span>`;
      } else {
        html += `<button class="page-btn ${p === currentPage ? 'active' : ''}" onclick="__tableEngine_${containerId}.goPage(${p})">${p}</button>`;
      }
    });
    html += `<button class="page-btn" onclick="__tableEngine_${containerId}.goPage(${currentPage + 1})" ${currentPage >= pages ? 'disabled' : ''}><svg data-lucide="chevron-right"></svg></button>`;
    paginationControls.innerHTML = html;
    if (window.lucide) lucide.createIcons();
  }

  function getPageRange(cur, total) {
    if (total <= 7) return Array.from({length: total}, (_, i) => i + 1);
    if (cur <= 4)   return [1,2,3,4,5,'…',total];
    if (cur >= total - 3) return [1,'…',total-4,total-3,total-2,total-1,total];
    return [1,'…',cur-1,cur,cur+1,'…',total];
  }

  // Events
  searchEl?.addEventListener('input', e => {
    searchTerm = e.target.value;
    currentPage = 1;
    applyFilters(); applySort(); render();
  });

  filterEl?.addEventListener('change', e => {
    filterVal = e.target.value;
    currentPage = 1;
    applyFilters(); applySort(); render();
  });

  container.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.getAttribute('data-col');
      if (sortCol === col) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortCol = col; sortDir = 'asc';
      }
      container.querySelectorAll('th').forEach(t => t.classList.remove('sorted-asc','sorted-desc'));
      th.classList.add(sortDir === 'asc' ? 'sorted-asc' : 'sorted-desc');
      applySort(); render();
    });
  });

  // Public API (exposed to inline onclick)
  const api = {
    goPage(p) {
      const pages = Math.ceil(filtered.length / perPage);
      if (p < 1 || p > pages) return;
      currentPage = p;
      render();
    }
  };
  window[`__tableEngine_${containerId}`] = api;

  applyFilters(); applySort(); render();
  return api;
}
