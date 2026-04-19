/* ─── Mock Data — NexusPanel Dashboard ──────────────────────── */

// ── User data
const FIRST_NAMES = ['Alex','Jordan','Taylor','Morgan','Casey','Riley','Avery','Quinn','Blake','Drew','Sam','Charlie','Jesse','Logan','Cameron','Skyler','Parker','Finley','Rowan','Emery','Jamie','Sage','River','Phoenix','Dakota','Reese','Kendall','Peyton','Hayden','Presley','Adriana','Marcus','Sophia','Daniel','Priya','Lucas','Zoe','Ethan','Layla','Noah','Isabella','Liam','Olivia','Emma','Ava','Aiden','Chloe','Mason','Grace'];
const LAST_NAMES = ['Chen','Patel','Rodriguez','Johnson','Williams','Brown','Jones','Garcia','Martinez','Davis','Wilson','Taylor','Anderson','Thomas','Jackson','White','Harris','Martin','Thompson','Moore','Lee','King','Wright','Lopez','Scott','Green','Adams','Baker','Gonzalez','Nelson','Carter','Mitchell','Perez','Roberts','Turner','Phillips','Campbell','Parker','Evans','Edwards','Collins','Stewart','Sanchez','Morris','Rogers','Reed','Cook','Morgan','Bell','Murphy'];
const DOMAINS = ['gmail.com','yahoo.com','outlook.com','hotmail.com','protonmail.com','icloud.com'];
const ROLES = ['Admin','Manager','Editor','Viewer'];
const STATUSES = ['Active','Active','Active','Active','Inactive','Pending'];

function rnd(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function rndInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

function generateUsers(n = 50) {
  const colors = ['#6c63ff','#00d4ff','#00d4aa','#ffa502','#ff4757','#ff6b9d','#a78bfa','#34d399'];
  const users = [];
  for (let i = 0; i < n; i++) {
    const fn = FIRST_NAMES[i % FIRST_NAMES.length];
    const ln = LAST_NAMES[i % LAST_NAMES.length];
    const joined = new Date(Date.now() - rndInt(1, 730) * 86400000);
    users.push({
      id: i + 1,
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@${rnd(DOMAINS)}`,
      role: i === 0 ? 'Admin' : rnd(ROLES),
      status: i < 3 ? 'Active' : rnd(STATUSES),
      joined: joined.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
      avatar: fn[0] + ln[0],
      color: colors[i % colors.length],
    });
  }
  return users;
}

const PRODUCTS = ['Starter Plan','Pro Plan','Enterprise Plan','Team Plan','Business Plan'];
const CUSTOMERS_NAMES = ['Apex Corp','BrightWave','CloudSync','DataBridge','EchoTech','FinFlow','GridLock','HorizonAI','InnovateCo','JetStream','KineticHub','LaunchPad','MeshWorks','NovaBase','OpenPath'];
const ORDER_STATUSES = ['Paid','Paid','Paid','Pending','Failed','Refunded'];

function generateOrders(n = 60) {
  const orders = [];
  for (let i = 0; i < n; i++) {
    const product = rnd(PRODUCTS);
    const amounts = { 'Starter Plan':29,'Pro Plan':79,'Enterprise Plan':299,'Team Plan':149,'Business Plan':199 };
    const seats = rndInt(1, 25);
    const date = new Date(Date.now() - rndInt(0, 90) * 86400000);
    orders.push({
      id: `NX-${String(10000 + i).padStart(5,'0')}`,
      product,
      customer: rnd(CUSTOMERS_NAMES),
      seats,
      amount: amounts[product] * seats,
      status: i < 5 ? 'Paid' : rnd(ORDER_STATUSES),
      date: date.toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }),
      dateRaw: date,
    });
  }
  orders.sort((a, b) => b.dateRaw - a.dateRaw);
  return orders;
}

// ── Chart data
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const WEEKS  = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];

const chartData = {
  revenue: {
    labels: MONTHS,
    values: [42000,58000,51000,67000,75000,88000,94000,82000,105000,118000,111000,128450],
  },
  signups: {
    labels: WEEKS,
    values: [210, 345, 287, 410, 389, 190, 260],
  },
  trafficSources: {
    labels: ['Organic Search','Direct','Referral','Social Media'],
    values: [38, 27, 21, 14],
  },
  monthlyRevenue: {
    labels: MONTHS,
    revenue:  [42000,58000,51000,67000,75000,88000,94000,82000,105000,118000,111000,128450],
    target:   [50000,60000,60000,70000,80000,85000,90000,90000,100000,110000,115000,120000],
  },
  userGrowth: {
    labels: MONTHS,
    values: [1200,2800,4500,6900,9200,11800,14600,17500,19900,21800,23100,24389],
  },
  funnel: {
    labels: ['Visits','Sign-Ups','Trial','Paid'],
    values: [84200, 12400, 5800, 3240],
  },
  devices: {
    labels: ['Desktop','Mobile','Tablet'],
    values: [54, 34, 12],
  },
};

const geoData = [
  { country: 'United States', flag: '🇺🇸', users: 9842, revenue: 51200, pct: 40 },
  { country: 'United Kingdom', flag: '🇬🇧', users: 3218, revenue: 18700, pct: 26 },
  { country: 'Germany',        flag: '🇩🇪', users: 2105, revenue: 12300, pct: 17 },
  { country: 'Canada',         flag: '🇨🇦', users: 1847, revenue: 9600,  pct: 15 },
  { country: 'Australia',      flag: '🇦🇺', users: 1377, revenue: 7100,  pct: 11 },
];

const activityData = [
  { icon:'user-plus', color:'purple', text:'<strong>Sophia Chen</strong> signed up for Enterprise Plan', time:'2 mins ago' },
  { icon:'credit-card', color:'green', text:'<strong>Apex Corp</strong> completed payment of <strong>$299</strong>', time:'14 mins ago' },
  { icon:'alert-triangle', color:'orange', text:'High API usage detected on <strong>Team Plan</strong> cluster', time:'32 mins ago' },
  { icon:'user-minus', color:'red', text:'<strong>Marcus Williams</strong> cancelled Starter Plan subscription', time:'1 hr ago' },
  { icon:'trending-up', color:'cyan', text:'Monthly revenue milestone <strong>$128K</strong> reached', time:'2 hrs ago' },
  { icon:'star', color:'purple', text:'<strong>DataBridge</strong> upgraded from Pro to Enterprise Plan', time:'3 hrs ago' },
  { icon:'refresh-cw', color:'orange', text:'<strong>Priya Patel</strong> requested a plan refund', time:'4 hrs ago' },
  { icon:'shield-check', color:'green', text:'Security audit completed — <strong>0 vulnerabilities</strong> found', time:'5 hrs ago' },
];

// Pre-generate so pages share the same data reference
const ALL_USERS  = generateUsers(50);
const ALL_ORDERS = generateOrders(60);
