// ── CHART.JS DEFAULTS ──
Chart.defaults.color = '#64748b';
Chart.defaults.borderColor = '#1e2d45';
Chart.defaults.font.family = "'DM Sans', sans-serif";

const ACCENT  = '#00d4ff';
const ACCENT2 = '#ff4d6d';
const ACCENT3 = '#a78bfa';
const ACCENT4 = '#34d399';
const WARN    = '#fbbf24';

// ── UTILS ──
function fmt(n) {
  if (n >= 1e9) return (n/1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n/1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n/1e3).toFixed(1) + 'K';
  return n.toString();
}

function fmtBig(n) {
  return n.toLocaleString('en-US');
}

// ── KPI ANIMATION ──
function animateKPI(el, target, prefix='', suffix='', isFloat=false) {
  let start = 0, duration = 1800;
  let startTime = null;
  function step(ts) {
    if (!startTime) startTime = ts;
    let progress = Math.min((ts - startTime) / duration, 1);
    let eased = 1 - Math.pow(1 - progress, 3);
    let val = eased * target;
    el.textContent = prefix + (isFloat ? val.toFixed(1) : fmt(Math.floor(val))) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// ── OVERVIEW CHARTS ──
let charts = {};

function initOverview() {
  const g = covidData.global;

  // KPI animations
  animateKPI(document.getElementById('kpi-cases'),   g.totalCases, '', '');
  animateKPI(document.getElementById('kpi-deaths'),  g.totalDeaths, '', '');
  animateKPI(document.getElementById('kpi-recov'),   g.totalRecovered, '', '');
  animateKPI(document.getElementById('kpi-active'),  g.activeCases, '', '');
  animateKPI(document.getElementById('kpi-vacc'),    g.vaccinationRate, '', '%', true);

  // Monthly Trend Line Chart
  const tCtx = document.getElementById('trend-chart').getContext('2d');
  if (charts.trend) charts.trend.destroy();
  charts.trend = new Chart(tCtx, {
    type: 'line',
    data: {
      labels: covidData.monthlyTrend.map(d => d.month),
      datasets: [
        {
          label: 'New Cases',
          data: covidData.monthlyTrend.map(d => d.cases),
          borderColor: ACCENT,
          backgroundColor: 'rgba(0,212,255,0.08)',
          tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2
        },
        {
          label: 'Deaths',
          data: covidData.monthlyTrend.map(d => d.deaths),
          borderColor: ACCENT2,
          backgroundColor: 'rgba(255,77,109,0.06)',
          tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2
        },
        {
          label: 'Recovered',
          data: covidData.monthlyTrend.map(d => d.recovered),
          borderColor: ACCENT4,
          backgroundColor: 'rgba(52,211,153,0.06)',
          tension: 0.4, fill: true, pointRadius: 3, borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top', labels: { usePointStyle: true, padding: 16 } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${fmt(ctx.parsed.y)}`
          }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(30,45,69,0.5)' }, ticks: { maxRotation: 45, font: { size: 11 } } },
        y: { grid: { color: 'rgba(30,45,69,0.5)' }, ticks: { callback: v => fmt(v) } }
      }
    }
  });

  // Continent Doughnut
  const cCtx = document.getElementById('continent-chart').getContext('2d');
  if (charts.continent) charts.continent.destroy();
  charts.continent = new Chart(cCtx, {
    type: 'doughnut',
    data: {
      labels: covidData.continentData.map(d => d.continent),
      datasets: [{
        data: covidData.continentData.map(d => d.cases),
        backgroundColor: [ACCENT, ACCENT2, ACCENT3, ACCENT4, WARN],
        borderColor: '#111827',
        borderWidth: 3,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true, cutout: '70%',
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12, font: { size: 12 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${fmt(ctx.raw)} cases` } }
      }
    }
  });

  // CFR Bar Chart
  const cfCtx = document.getElementById('cfr-chart').getContext('2d');
  if (charts.cfr) charts.cfr.destroy();
  const top10 = covidData.countries.slice(0, 10);
  charts.cfr = new Chart(cfCtx, {
    type: 'bar',
    data: {
      labels: top10.map(d => d.name),
      datasets: [{
        label: 'Case Fatality Rate (%)',
        data: top10.map(d => ((d.deaths / d.cases) * 100).toFixed(2)),
        backgroundColor: top10.map((_, i) => i < 3 ? ACCENT2 : 'rgba(255,77,109,0.4)'),
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      responsive: true, indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { color: 'rgba(30,45,69,0.5)' }, ticks: { callback: v => v + '%' } },
        y: { grid: { display: false } }
      }
    }
  });
}

// ── COUNTRY TABLE ──
let sortCol = 'cases', sortDir = -1;
let continentFilter = 'all';

function renderCountryTable() {
  let data = [...covidData.countries];
  if (continentFilter !== 'all') {
    data = data.filter(d => d.continent === continentFilter);
  }
  data.sort((a, b) => sortDir * (b[sortCol] - a[sortCol]));

  const max = { cases: Math.max(...data.map(d => d.cases)), deaths: Math.max(...data.map(d => d.deaths)), vaccinated: 100 };
  const tbody = document.getElementById('country-tbody');
  tbody.innerHTML = data.map((d, i) => `
    <tr>
      <td><span class="rank-badge ${i < 3 ? 'top3' : ''}">${i+1}</span></td>
      <td style="font-weight:600;color:var(--text)">${d.name}</td>
      <td><span style="font-size:11px;padding:3px 8px;border-radius:10px;background:rgba(0,212,255,0.08);color:var(--accent)">${d.continent}</span></td>
      <td>
        <div class="bar-cell">
          <span style="font-family:'Space Mono',monospace;font-size:12px;color:var(--accent);min-width:50px">${fmt(d.cases)}</span>
          <div class="mini-bar"><div class="mini-bar-fill" style="width:${(d.cases/max.cases)*100}%"></div></div>
        </div>
      </td>
      <td>
        <div class="bar-cell">
          <span style="font-family:'Space Mono',monospace;font-size:12px;color:var(--accent2);min-width:50px">${fmt(d.deaths)}</span>
          <div class="mini-bar"><div class="mini-bar-fill red" style="width:${(d.deaths/max.deaths)*100}%"></div></div>
        </div>
      </td>
      <td style="font-family:'Space Mono',monospace;font-size:12px;color:var(--warn)">${((d.deaths/d.cases)*100).toFixed(2)}%</td>
      <td>
        <div class="bar-cell">
          <span style="font-family:'Space Mono',monospace;font-size:12px;color:var(--accent4);min-width:40px">${d.vaccinated}%</span>
          <div class="mini-bar"><div class="mini-bar-fill green" style="width:${d.vaccinated}%"></div></div>
        </div>
      </td>
    </tr>
  `).join('');
}

function initCountries() {
  renderCountryTable();
  document.querySelectorAll('[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (sortCol === col) sortDir *= -1;
      else { sortCol = col; sortDir = -1; }
      renderCountryTable();
    });
  });
  document.querySelectorAll('.filter-btn[data-continent]').forEach(btn => {
    btn.addEventListener('click', () => {
      continentFilter = btn.dataset.continent;
      document.querySelectorAll('.filter-btn[data-continent]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCountryTable();
    });
  });
}

// ── VACCINATION PANEL ──
function initVaccination() {
  // Vaccination bar chart
  const vCtx = document.getElementById('vacc-chart').getContext('2d');
  if (charts.vacc) charts.vacc.destroy();
  const sorted = [...covidData.countries].sort((a,b) => b.vaccinated - a.vaccinated);
  charts.vacc = new Chart(vCtx, {
    type: 'bar',
    data: {
      labels: sorted.map(d => d.name),
      datasets: [{
        label: 'Vaccination Rate (%)',
        data: sorted.map(d => d.vaccinated),
        backgroundColor: sorted.map(d =>
          d.vaccinated >= 85 ? ACCENT4 :
          d.vaccinated >= 70 ? ACCENT :
          d.vaccinated >= 50 ? WARN : ACCENT2
        ),
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` Vaccination: ${ctx.raw}%` } }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { grid: { color: 'rgba(30,45,69,0.5)' }, max: 100, ticks: { callback: v => v + '%' } }
      }
    }
  });

  // Continent vaccination progress
  const progressList = document.getElementById('continent-progress');
  progressList.innerHTML = covidData.continentData.map(d => `
    <div class="progress-item">
      <div class="progress-header">
        <span class="progress-name">${d.continent}</span>
        <span class="progress-val">${d.vaccinated}%</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" data-width="${d.vaccinated}"
          style="background: ${d.vaccinated >= 80 ? 'linear-gradient(90deg,'+ACCENT4+','+ACCENT+')' :
                              d.vaccinated >= 60 ? 'linear-gradient(90deg,'+ACCENT+','+ACCENT3+')' :
                              'linear-gradient(90deg,'+WARN+','+ACCENT2+')'}">
        </div>
      </div>
    </div>
  `).join('');

  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(el => {
      el.style.width = el.dataset.width + '%';
    });
  }, 100);
}

// ── ANALYTICS PANEL ──
function initAnalytics() {
  // Age group deaths chart
  const aCtx = document.getElementById('age-chart').getContext('2d');
  if (charts.age) charts.age.destroy();
  charts.age = new Chart(aCtx, {
    type: 'bar',
    data: {
      labels: covidData.ageGroups.map(d => d.group),
      datasets: [
        {
          label: 'Death Share (%)',
          data: covidData.ageGroups.map(d => d.deathShare),
          backgroundColor: ACCENT2, borderRadius: 4, borderSkipped: false
        },
        {
          label: 'Case Share (%)',
          data: covidData.ageGroups.map(d => d.caseShare),
          backgroundColor: 'rgba(0,212,255,0.5)', borderRadius: 4, borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(30,45,69,0.5)' }, ticks: { callback: v => v + '%' } }
      }
    }
  });

  // Hospitalization radar
  const hCtx = document.getElementById('hosp-chart').getContext('2d');
  if (charts.hosp) charts.hosp.destroy();
  charts.hosp = new Chart(hCtx, {
    type: 'radar',
    data: {
      labels: covidData.ageGroups.map(d => 'Age ' + d.group),
      datasets: [{
        label: 'Hospitalization Rate (%)',
        data: covidData.ageGroups.map(d => d.hospitalization),
        borderColor: ACCENT3,
        backgroundColor: 'rgba(167,139,250,0.15)',
        pointBackgroundColor: ACCENT3,
        borderWidth: 2, pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top' } },
      scales: {
        r: {
          grid: { color: 'rgba(30,45,69,0.7)' },
          ticks: { backdropColor: 'transparent', color: '#64748b', callback: v => v + '%' },
          pointLabels: { color: '#94a3b8', font: { size: 12 } }
        }
      }
    }
  });

  // Variants
  const variantGrid = document.getElementById('variant-grid');
  variantGrid.innerHTML = covidData.variants.map(v => `
    <div class="variant-card">
      <div class="variant-name">${v.name}</div>
      <div class="variant-period">${v.period}</div>
      <div class="variant-stat">Severity</div>
      <div class="variant-meter">
        <div class="variant-meter-fill" style="width:${v.severity*10}%;background:${ACCENT2}"></div>
      </div>
      <div class="variant-stat">Transmissibility</div>
      <div class="variant-meter">
        <div class="variant-meter-fill" style="width:${v.transmissibility*10}%;background:${ACCENT}"></div>
      </div>
    </div>
  `).join('');
}

// ── TAB SWITCHING ──
let initialized = { overview: false, countries: false, vaccination: false, analytics: false };

function switchTab(tab) {
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
  document.getElementById(`panel-${tab}`).classList.add('active');

  if (!initialized[tab]) {
    initialized[tab] = true;
    if (tab === 'overview')    initOverview();
    if (tab === 'countries')   initCountries();
    if (tab === 'vaccination') initVaccination();
    if (tab === 'analytics')   initAnalytics();
  }
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
  switchTab('overview');
});
