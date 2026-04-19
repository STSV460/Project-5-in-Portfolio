/* ─── Analytics Page Charts ──────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  buildMonthlyRevenueChart();
  buildUserGrowthChart();
  buildFunnelChart();
  buildDevicesChart();
  buildGeoTable();
  initDateRange();
});

const PURPLE = '#6c63ff';
const CYAN   = '#00d4ff';
const GREEN  = '#00d4aa';
const ORANGE = '#ffa502';

/* ── Monthly revenue — revenue vs target ──────────────────────── */
function buildMonthlyRevenueChart() {
  const canvas = document.getElementById('monthlyRevenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.monthlyRevenue.labels,
      datasets: [
        {
          label: 'Revenue',
          data: chartData.monthlyRevenue.revenue,
          borderColor: PURPLE,
          borderWidth: 2.5,
          pointBackgroundColor: PURPLE,
          pointBorderColor: '#0f0f1a',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 7,
          fill: true,
          backgroundColor: (ctx) => {
            const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, ctx.chart.height);
            g.addColorStop(0, 'rgba(108,99,255,0.22)');
            g.addColorStop(1, 'rgba(108,99,255,0.01)');
            return g;
          },
          tension: 0.45,
        },
        {
          label: 'Target',
          data: chartData.monthlyRevenue.target,
          borderColor: 'rgba(0,212,255,0.6)',
          borderWidth: 2,
          borderDash: [6, 4],
          pointRadius: 0,
          fill: false,
          tension: 0.45,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#16213e',
          borderColor: 'rgba(108,99,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: {
            label: (ctx) => `  ${ctx.dataset.label}: $${ctx.raw.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8892b0' }, border: { display: false } },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#8892b0', callback: v => '$' + (v >= 1000 ? v/1000 + 'K' : v) },
          border: { display: false },
        },
      },
      animation: { duration: 1000, easing: 'easeInOutQuart' },
    },
  });

  const leg = document.getElementById('revenue-legend');
  if (leg) {
    leg.innerHTML = `
      <div class="legend-item"><div class="legend-dot" style="background:${PURPLE}"></div>Revenue</div>
      <div class="legend-item"><div class="legend-dot" style="background:rgba(0,212,255,0.6);border:2px dashed rgba(0,212,255,0.6);width:16px;height:4px;border-radius:0;margin-top:3px"></div>Target</div>
    `;
  }
}

/* ── User growth area chart ───────────────────────────────────── */
function buildUserGrowthChart() {
  const canvas = document.getElementById('userGrowthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.userGrowth.labels,
      datasets: [{
        label: 'Total Users',
        data: chartData.userGrowth.values,
        borderColor: CYAN,
        borderWidth: 2.5,
        pointBackgroundColor: CYAN,
        pointBorderColor: '#0f0f1a',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7,
        fill: true,
        backgroundColor: (ctx) => {
          const g = ctx.chart.ctx.createLinearGradient(0, 0, 0, ctx.chart.height);
          g.addColorStop(0, 'rgba(0,212,255,0.2)');
          g.addColorStop(1, 'rgba(0,212,255,0.01)');
          return g;
        },
        tension: 0.45,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#16213e',
          borderColor: 'rgba(0,212,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: { label: (ctx) => `  Users: ${ctx.raw.toLocaleString()}` },
        },
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8892b0' }, border: { display: false } },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#8892b0', callback: v => v >= 1000 ? v/1000 + 'K' : v },
          border: { display: false },
        },
      },
      animation: { duration: 1000, easing: 'easeInOutQuart' },
    },
  });
}

/* ── Conversion funnel horizontal bar ─────────────────────────── */
function buildFunnelChart() {
  const canvas = document.getElementById('funnelChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartData.funnel.labels,
      datasets: [{
        label: 'Count',
        data: chartData.funnel.values,
        backgroundColor: [
          'rgba(108,99,255,0.85)',
          'rgba(0,212,255,0.75)',
          'rgba(0,212,170,0.75)',
          'rgba(255,165,2,0.85)',
        ],
        borderRadius: 6,
        borderSkipped: false,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#16213e',
          borderColor: 'rgba(108,99,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: {
            label: (ctx) => {
              const pct = (ctx.raw / chartData.funnel.values[0] * 100).toFixed(1);
              return `  ${ctx.raw.toLocaleString()} (${pct}%)`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#8892b0', callback: v => v >= 1000 ? (v/1000).toFixed(0) + 'K' : v },
          border: { display: false },
        },
        y: { grid: { display: false }, ticks: { color: '#8892b0' }, border: { display: false } },
      },
      animation: { duration: 900, easing: 'easeInOutQuart' },
    },
  });
}

/* ── Device breakdown donut ───────────────────────────────────── */
function buildDevicesChart() {
  const canvas = document.getElementById('devicesChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: chartData.devices.labels,
      datasets: [{
        data: chartData.devices.values,
        backgroundColor: [PURPLE, CYAN, ORANGE],
        borderColor: '#0f0f1a',
        borderWidth: 3,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#16213e',
          borderColor: 'rgba(108,99,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: { label: (ctx) => `  ${ctx.label}: ${ctx.raw}%` },
        },
      },
      animation: { duration: 900, easing: 'easeInOutQuart' },
    },
  });

  const leg = document.getElementById('devices-legend');
  if (leg) {
    const colors = [PURPLE, CYAN, ORANGE];
    leg.innerHTML = chartData.devices.labels.map((l, i) =>
      `<div class="legend-item">
        <div class="legend-dot" style="background:${colors[i]}"></div>
        ${l} <strong style="color:var(--text-primary);margin-left:4px">${chartData.devices.values[i]}%</strong>
      </div>`
    ).join('');
  }
}

/* ── Geographic table ─────────────────────────────────────────── */
function buildGeoTable() {
  const container = document.getElementById('geo-table');
  if (!container) return;

  container.innerHTML = geoData.map(row => `
    <div class="geo-row animate-fade-in">
      <div class="geo-country">
        <span class="geo-flag">${row.flag}</span>
        ${row.country}
      </div>
      <div class="geo-value">${row.users.toLocaleString()}</div>
      <div class="geo-revenue">$${row.revenue.toLocaleString()}</div>
      <div class="geo-bar-wrap">
        <div class="geo-pct">${row.pct}%</div>
        <div class="progress-bar">
          <div class="progress-fill purple" style="width:${row.pct}%"></div>
        </div>
      </div>
    </div>
  `).join('');
}
