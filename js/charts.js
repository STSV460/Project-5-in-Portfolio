/* ─── Dashboard Charts ───────────────────────────────────────── */

// Chart.js global defaults
Chart.defaults.color = '#8892b0';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;

const PURPLE = '#6c63ff';
const CYAN   = '#00d4ff';
const GREEN  = '#00d4aa';
const ORANGE = '#ffa502';
const RED    = '#ff4757';

function gradientFill(ctx, colorStart, colorEnd) {
  const g = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
  g.addColorStop(0, colorStart);
  g.addColorStop(1, colorEnd);
  return g;
}

document.addEventListener('DOMContentLoaded', () => {
  buildRevenueChart();
  buildDonutChart();
  buildSignupsChart();
  buildActivityFeed();
});

/* ── Revenue area chart ───────────────────────────────────────── */
function buildRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: chartData.revenue.labels,
      datasets: [{
        label: 'Revenue',
        data: chartData.revenue.values,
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
          g.addColorStop(0, 'rgba(108,99,255,0.25)');
          g.addColorStop(1, 'rgba(108,99,255,0.01)');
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
          borderColor: 'rgba(108,99,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: {
            label: (ctx) => `  Revenue: $${ctx.raw.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
          ticks: { color: '#8892b0' },
          border: { display: false },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
          ticks: {
            color: '#8892b0',
            callback: v => '$' + (v >= 1000 ? (v/1000) + 'K' : v),
          },
          border: { display: false },
        },
      },
      animation: { duration: 1000, easing: 'easeInOutQuart' },
    },
  });
}

/* ── Traffic sources donut ────────────────────────────────────── */
function buildDonutChart() {
  const canvas = document.getElementById('trafficChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: chartData.trafficSources.labels,
      datasets: [{
        data: chartData.trafficSources.values,
        backgroundColor: [PURPLE, CYAN, GREEN, ORANGE],
        borderColor: '#0f0f1a',
        borderWidth: 3,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '72%',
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
            label: (ctx) => `  ${ctx.label}: ${ctx.raw}%`,
          },
        },
      },
      animation: { duration: 900, easing: 'easeInOutQuart' },
    },
  });

  // Custom legend
  const legendEl = document.getElementById('traffic-legend');
  if (legendEl) {
    const colors = [PURPLE, CYAN, GREEN, ORANGE];
    legendEl.innerHTML = chartData.trafficSources.labels.map((l, i) =>
      `<div class="legend-item">
        <div class="legend-dot" style="background:${colors[i]}"></div>
        <span>${l}</span>
        <strong style="color:var(--text-primary);margin-left:4px">${chartData.trafficSources.values[i]}%</strong>
      </div>`
    ).join('');
  }
}

/* ── Weekly signups bar chart ─────────────────────────────────── */
function buildSignupsChart() {
  const canvas = document.getElementById('signupsChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: chartData.signups.labels,
      datasets: [{
        label: 'Sign-ups',
        data: chartData.signups.values,
        backgroundColor: (ctx) => {
          const max = Math.max(...chartData.signups.values);
          return ctx.raw === max ? CYAN : 'rgba(0,212,255,0.35)';
        },
        borderRadius: 6,
        borderSkipped: false,
        hoverBackgroundColor: CYAN,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#16213e',
          borderColor: 'rgba(0,212,255,0.3)',
          borderWidth: 1,
          titleColor: '#e8eaf6',
          bodyColor: '#8892b0',
          padding: 12,
          callbacks: {
            label: (ctx) => `  Sign-ups: ${ctx.raw.toLocaleString()}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: { color: '#8892b0' },
          border: { display: false },
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false },
          ticks: { color: '#8892b0' },
          border: { display: false },
        },
      },
      animation: { duration: 900, easing: 'easeInOutQuart' },
    },
  });
}

/* ── Activity feed ────────────────────────────────────────────── */
function buildActivityFeed() {
  const list = document.getElementById('activity-list');
  if (!list) return;

  list.innerHTML = activityData.map((item, i) => `
    <div class="activity-item animate-fade-in delay-${i + 1}">
      <div class="activity-icon ${item.color}">
        <svg data-lucide="${item.icon}"></svg>
      </div>
      <div class="activity-content">
        <div class="activity-text">${item.text}</div>
        <div class="activity-time">${item.time}</div>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}
