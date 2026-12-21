/* ========== ORDERS DATA ========== */
const ORDERS = [
  { id:'#ORD-7241', name:'Sarah Mitchell', seed:'cust1', date:'2025-03-14', amount:249.00, status:'paid' },
  { id:'#ORD-7240', name:'James Carter', seed:'cust2', date:'2025-03-14', amount:89.50, status:'paid' },
  { id:'#ORD-7239', name:'Aisha Khan', seed:'cust3', date:'2025-03-13', amount:412.00, status:'pending' },
  { id:'#ORD-7238', name:'Daniel Lee', seed:'cust4', date:'2025-03-13', amount:56.00, status:'paid' },
  { id:'#ORD-7237', name:'Emma Wilson', seed:'cust5', date:'2025-03-12', amount:178.25, status:'failed' },
  { id:'#ORD-7236', name:'Omar Farooq', seed:'cust6', date:'2025-03-12', amount:92.00, status:'paid' }
];

/* ========== ACTIVITY DATA ========== */
const ACTIVITY = [
  { icon:'fa-cart-shopping', type:'green', text:'<strong>Sarah Mitchell</strong> placed a new order <strong>#ORD-7241</strong>', time:'2 min ago' },
  { icon:'fa-user-plus', type:'blue', text:'<strong>12 new users</strong> signed up today', time:'18 min ago' },
  { icon:'fa-star', type:'purple', text:'<strong>Daniel Lee</strong> left a 5-star review', time:'1 hour ago' },
  { icon:'fa-credit-card', type:'orange', text:'Payment <strong>failed</strong> for order #ORD-7237', time:'2 hours ago' },
  { icon:'fa-chart-line', type:'green', text:'Revenue exceeded <strong>$80K</strong> this month', time:'4 hours ago' }
];

/* ========== RENDER ORDERS ========== */
const ordersBody = document.getElementById('ordersBody');
ordersBody.innerHTML = ORDERS.map(o => `
  <tr>
    <td><strong>${o.id}</strong></td>
    <td>
      <div class="customer-cell">
        <img src="https://picsum.photos/seed/${o.seed}/60/60" alt="${o.name}">
        <span>${o.name}</span>
      </div>
    </td>
    <td>${o.date}</td>
    <td><strong>$${o.amount.toFixed(2)}</strong></td>
    <td><span class="badge ${o.status}">${o.status}</span></td>
  </tr>
`).join('');

/* ========== RENDER ACTIVITY ========== */
const activityList = document.getElementById('activityList');
activityList.innerHTML = ACTIVITY.map(a => `
  <div class="activity-item">
    <div class="activity-icon ${a.type}"><i class="fas ${a.icon}"></i></div>
    <div class="activity-text">${a.text}</div>
    <div class="activity-time">${a.time}</div>
  </div>
`).join('');

/* ========== CHART: LINE ========== */
const lineData = {
  12: [42, 55, 48, 62, 70, 65, 82, 78, 90, 85, 94, 102],
  6:  [65, 82, 78, 90, 85, 94],
  3:  [78, 90, 94]
};

function drawLineChart(range = 12) {
  const canvas = document.getElementById('lineChart');
  const ctx = canvas.getContext('2d');
  const data = lineData[range];
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 260 * dpr;
  ctx.scale(dpr, dpr);

  const W = rect.width;
  const H = 260;
  const pad = { top: 20, right: 20, bottom: 30, left: 40 };
  const cw = W - pad.left - pad.right;
  const ch = H - pad.top - pad.bottom;

  ctx.clearRect(0, 0, W, H);

  const max = Math.max(...data) * 1.1;
  const min = 0;
  const stepX = cw / (data.length - 1);
  const y = (v) => pad.top + ch - ((v - min) / (max - min)) * ch;

  // Grid lines
  ctx.strokeStyle = '#232841';
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, sans-serif';
  ctx.fillStyle = '#8b91a8';
  for (let i = 0; i <= 4; i++) {
    const gy = pad.top + (ch / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(pad.left + cw, gy);
    ctx.stroke();
    const val = Math.round(max - (max / 4) * i);
    ctx.fillText('$' + val + 'k', 4, gy + 4);
  }

  // Area fill
  const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + ch);
  grad.addColorStop(0, 'rgba(59,130,246,0.25)');
  grad.addColorStop(1, 'rgba(59,130,246,0)');
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top + ch);
  data.forEach((v, i) => {
    ctx.lineTo(pad.left + i * stepX, y(v));
  });
  ctx.lineTo(pad.left + (data.length - 1) * stepX, pad.top + ch);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad.left + i * stepX;
    const yy = y(v);
    if (i === 0) ctx.moveTo(x, yy);
    else ctx.lineTo(x, yy);
  });
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Points
  data.forEach((v, i) => {
    const x = pad.left + i * stepX;
    const yy = y(v);
    ctx.beginPath();
    ctx.arc(x, yy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0b0d14';
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // X labels
  const months = range === 12
    ? ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    : range === 6
      ? ['Oct','Nov','Dec','Jan','Feb','Mar']
      : ['Jan','Feb','Mar'];
  ctx.fillStyle = '#8b91a8';
  ctx.font = '11px Inter, sans-serif';
  data.forEach((_, i) => {
    const x = pad.left + i * stepX;
    ctx.fillText(months[i], x - 10, H - 8);
  });
}

/* ========== CHART: DONUT ========== */
function drawDonut() {
  const canvas = document.getElementById('donutChart');
  const ctx = canvas.getContext('2d');
  const segments = [
    { value: 42, color: '#22c55e' },
    { value: 28, color: '#3b82f6' },
    { value: 18, color: '#a855f7' },
    { value: 12, color: '#f59e0b' }
  ];
  const cx = 110, cy = 110, r = 90, inner = 62;
  const total = segments.reduce((s, x) => s + x.value, 0);
  let start = -Math.PI / 2;

  ctx.clearRect(0, 0, 220, 220);

  segments.forEach(seg => {
    const angle = (seg.value / total) * Math.PI * 2;
    const end = start + angle;
    ctx.beginPath();
    ctx.arc(cx, cy, r, start, end);
    ctx.arc(cx, cy, inner, end, start, true);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    start = end;
  });
}

/* ========== CHART: BAR ========== */
function drawBarChart() {
  const canvas = document.getElementById('barChart');
  const ctx = canvas.getContext('2d');
  const data = [35, 52, 44, 68, 58, 82, 71];
  const labels = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 240 * dpr;
  ctx.scale(dpr, dpr);

  const W = rect.width, H = 240;
  const pad = { top: 20, right: 10, bottom: 30, left: 30 };
  const cw = W - pad.left - pad.right;
  const ch = H - pad.top - pad.bottom;
  const max = Math.max(...data) * 1.15;
  const barW = cw / data.length * 0.6;
  const gap = cw / data.length;

  ctx.clearRect(0, 0, W, H);

  data.forEach((v, i) => {
    const barH = (v / max) * ch;
    const x = pad.left + i * gap + (gap - barW) / 2;
    const yy = pad.top + ch - barH;

    const grad = ctx.createLinearGradient(0, yy, 0, pad.top + ch);
    grad.addColorStop(0, '#3b82f6');
    grad.addColorStop(1, '#a855f7');
    ctx.fillStyle = grad;

    // Rounded top
    ctx.beginPath();
    const r = Math.min(6, barW / 2);
    ctx.moveTo(x, yy + r);
    ctx.arcTo(x, yy, x + r, yy, r);
    ctx.lineTo(x + barW - r, yy);
    ctx.arcTo(x + barW, yy, x + barW, yy + r, r);
    ctx.lineTo(x + barW, pad.top + ch);
    ctx.lineTo(x, pad.top + ch);
    ctx.closePath();
    ctx.fill();

    // Label
    ctx.fillStyle = '#8b91a8';
    ctx.font = '11px Inter, sans-serif';
    ctx.fillText(labels[i], x + barW / 2 - 10, H - 8);
  });

  // Y grid
  ctx.strokeStyle = '#232841';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const gy = pad.top + (ch / 3) * i;
    ctx.beginPath();
    ctx.moveTo(pad.left, gy);
    ctx.lineTo(W - pad.right, gy);
    ctx.stroke();
  }
}

/* ========== TABS ========== */
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    drawLineChart(+tab.dataset.range);
  });
});

/* ========== INIT ========== */
function initCharts() {
  drawLineChart(12);
  drawDonut();
  drawBarChart();
}

window.addEventListener('load', initCharts);
window.addEventListener('resize', () => {
  clearTimeout(window._resizeTimer);
  window._resizeTimer = setTimeout(initCharts, 200);
});