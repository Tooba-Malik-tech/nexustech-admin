// ── Products ──────────────────────────────────────────────────
export const PRODUCTS = [
  { id:1, name:'NeuraPhone X1',   category:'Smartphones', price:1299, stock:23,  sold:847,  rating:4.9, status:'active',  emoji:'📱', revenue:1099953, badge:'NEW',  badgeColor:'#00FFD1' },
  { id:2, name:'OmegaBook Pro',   category:'Laptops',     price:2499, stock:7,   sold:312,  rating:4.8, status:'active',  emoji:'💻', revenue:779688,  badge:'HOT',  badgeColor:'#FF4D6D' },
  { id:3, name:'AeroTab X',       category:'Tablets',     price:899,  stock:34,  sold:521,  rating:4.7, status:'active',  emoji:'📲', revenue:467379,  badge:'SALE', badgeColor:'#FFB800' },
  { id:4, name:'PulseWatch Ultra',category:'Wearables',   price:599,  stock:89,  sold:1102, rating:4.9, status:'active',  emoji:'⌚', revenue:660098,  badge:'TOP',  badgeColor:'#7C3AED' },
  { id:5, name:'SonicArc Buds',   category:'Audio',       price:349,  stock:156, sold:2341, rating:4.8, status:'active',  emoji:'🎧', revenue:816809,  badge:'AWARD',badgeColor:'#10B981' },
  { id:6, name:'VisionDome VR',   category:'XR / VR',     price:3499, stock:4,   sold:89,   rating:4.9, status:'active',  emoji:'🥽', revenue:311411,  badge:'ULTRA',badgeColor:'#F472B6' },
  { id:7, name:'QuantumRouter X', category:'Networking',  price:799,  stock:45,  sold:203,  rating:4.6, status:'active',  emoji:'📡', revenue:162197,  badge:'NEW',  badgeColor:'#00FFD1' },
  { id:8, name:'HoloCam 360',     category:'Cameras',     price:1899, stock:18,  sold:134,  rating:4.7, status:'paused',  emoji:'📷', revenue:254466,  badge:'PRO',  badgeColor:'#FF4D6D' },
  { id:9, name:'NanoDesk S1',     category:'Accessories', price:249,  stock:0,   sold:432,  rating:4.5, status:'out',     emoji:'🖥️', revenue:107568,  badge:'',     badgeColor:'' },
  { id:10,name:'AirMouse Pro',    category:'Accessories', price:129,  stock:201, sold:876,  rating:4.4, status:'active',  emoji:'🖱️', revenue:112983,  badge:'',     badgeColor:'' },
];

// ── Orders ────────────────────────────────────────────────────
const statuses = ['delivered','processing','shipped','pending','cancelled'];
const customers = [
  {name:'Sarah Chen',    email:'sarah.chen@email.com',    country:'🇺🇸 USA',     avatar:'👩‍💼'},
  {name:'Marcus Webb',   email:'m.webb@techcorp.io',      country:'🇬🇧 UK',      avatar:'🧑‍💻'},
  {name:'Dr. Priya N.',  email:'priya.n@stanford.edu',    country:'🇮🇳 India',   avatar:'👩‍⚕️'},
  {name:'Jake Morrison', email:'jake.m@studio.com',       country:'🇨🇦 Canada',  avatar:'🧔'},
  {name:'Yuki Tanaka',   email:'yuki@design.jp',          country:'🇯🇵 Japan',   avatar:'👩‍🎨'},
  {name:'Carlos Rivera', email:'c.rivera@mx.net',          country:'🇲🇽 Mexico',  avatar:'👨‍💼'},
  {name:'Emma Schmidt',  email:'emma.s@berlin.de',        country:'🇩🇪 Germany', avatar:'👩‍🔬'},
  {name:'Liam O\'Brien', email:'liam.ob@dublin.ie',       country:'🇮🇪 Ireland', avatar:'🧑‍🎤'},
  {name:'Fatima Al-Z.',  email:'fatima@uae.ae',           country:'🇦🇪 UAE',     avatar:'👩‍💻'},
  {name:'Noah Kim',      email:'noah.kim@seoul.kr',       country:'🇰🇷 Korea',   avatar:'🧑‍🎓'},
  {name:'Amara Osei',    email:'a.osei@lagos.ng',         country:'🇳🇬 Nigeria', avatar:'👨‍🎨'},
  {name:'Sofia Rossi',   email:'sofia.r@milan.it',        country:'🇮🇹 Italy',   avatar:'👩‍🍳'},
];

function randDate(daysAgo) {
  const d = new Date(); d.setDate(d.getDate() - Math.floor(Math.random()*daysAgo));
  return d.toISOString().split('T')[0];
}
function randId() { return '#NT' + Math.floor(10000+Math.random()*90000); }

export const ORDERS = Array.from({length:48}, (_,i) => {
  const cust = customers[i % customers.length];
  const prod = PRODUCTS[i % PRODUCTS.length];
  const qty = Math.ceil(Math.random()*3);
  const total = prod.price * qty;
  return {
    id: randId(), orderId: i+1,
    customer: cust.name, email: cust.email,
    country: cust.country, avatar: cust.avatar,
    product: prod.name, productEmoji: prod.emoji,
    category: prod.category, qty,
    total, status: statuses[i % statuses.length],
    date: randDate(60), paymentMethod: i%3===0?'Apple Pay':i%3===1?'Visa •••• 4242':'Crypto',
  };
});

// ── Customers ─────────────────────────────────────────────────
export const CUSTOMERS = customers.map((c, i) => ({
  ...c, id: i+1,
  totalOrders: Math.floor(2+Math.random()*15),
  totalSpent: Math.floor(500+Math.random()*8000),
  joinDate: randDate(400),
  lastOrder: randDate(30),
  tier: i<3?'VIP':i<7?'Gold':'Standard',
  status: i===8?'inactive':'active',
}));

// ── Chart data ────────────────────────────────────────────────
export const MONTHLY_REVENUE = [
  {month:'Aug', revenue:312000, orders:184, target:300000},
  {month:'Sep', revenue:284000, orders:162, target:310000},
  {month:'Oct', revenue:398000, orders:219, target:360000},
  {month:'Nov', revenue:521000, orders:291, target:400000},
  {month:'Dec', revenue:687000, orders:382, target:600000},
  {month:'Jan', revenue:445000, orders:248, target:450000},
  {month:'Feb', revenue:398000, orders:227, target:420000},
];

export const CATEGORY_BREAKDOWN = [
  {name:'Smartphones', value:32, color:'#00FFD1', revenue:1099953},
  {name:'Audio',       value:21, color:'#10B981', revenue:816809},
  {name:'Laptops',     value:18, color:'#FF4D6D', revenue:779688},
  {name:'Wearables',   value:14, color:'#7C3AED', revenue:660098},
  {name:'Tablets',     value:9,  color:'#FFB800', revenue:467379},
  {name:'Other',       value:6,  color:'#3B82F6', revenue:312000},
];

export const TRAFFIC_SOURCES = [
  {source:'Organic Search', sessions:18420, conversion:3.2, color:'#00FFD1'},
  {source:'Direct',         sessions:12340, conversion:4.8, color:'#7C3AED'},
  {source:'Social Media',   sessions:9870,  conversion:2.1, color:'#FF4D6D'},
  {source:'Email Campaign', sessions:6540,  conversion:6.4, color:'#FFB800'},
  {source:'Paid Ads',       sessions:4320,  conversion:5.1, color:'#10B981'},
  {source:'Referral',       sessions:2180,  conversion:3.7, color:'#3B82F6'},
];

export const WEEKLY_ORDERS = [
  {day:'Mon', orders:42}, {day:'Tue', orders:67}, {day:'Wed', orders:53},
  {day:'Thu', orders:88}, {day:'Fri', orders:121},{day:'Sat', orders:94},
  {day:'Sun', orders:61},
];

// ── KPI Stats ─────────────────────────────────────────────────
export const KPI_STATS = [
  { label:'Total Revenue',   value:'$4.2M',  raw:4200000, change:+18.4, icon:'💰', color:'#00FFD1', sub:'vs last month' },
  { label:'Total Orders',    value:'4,861',  raw:4861,    change:+12.7, icon:'📦', color:'#7C3AED', sub:'vs last month' },
  { label:'Active Customers',value:'3,209',  raw:3209,    change:+8.3,  icon:'👥', color:'#FF4D6D', sub:'vs last month' },
  { label:'Avg Order Value', value:'$863',   raw:863,     change:+5.1,  icon:'📈', color:'#FFB800', sub:'vs last month' },
  { label:'Conversion Rate', value:'3.8%',   raw:3.8,     change:-0.4,  icon:'🎯', color:'#10B981', sub:'vs last month' },
  { label:'Return Rate',     value:'2.1%',   raw:2.1,     change:-0.8,  icon:'↩️', color:'#3B82F6', sub:'vs last month' },
];

// ── Notifications ─────────────────────────────────────────────
export const NOTIFICATIONS = [
  {id:1, type:'order',   msg:'New order #NT92847 — VisionDome VR × 2', time:'2 min ago',  read:false},
  {id:2, type:'alert',   msg:'OmegaBook Pro stock critically low (7 units)', time:'14 min ago', read:false},
  {id:3, type:'user',    msg:'New VIP customer: Sarah Chen joined', time:'1 hr ago',  read:false},
  {id:4, type:'revenue', msg:'Daily revenue target exceeded by 23%', time:'3 hrs ago', read:true},
  {id:5, type:'order',   msg:'Order #NT81234 cancelled — refund initiated', time:'5 hrs ago', read:true},
  {id:6, type:'alert',   msg:'NanoDesk S1 is out of stock', time:'1 day ago', read:true},
];

export const ACTIVITY_LOG = [
  {id:1, action:'Product Updated',  detail:'NeuraPhone X1 price changed $1,599 → $1,299', time:'10:24 AM', type:'edit'},
  {id:2, action:'Order Fulfilled',  detail:'#NT92811 shipped via FedEx Express',           time:'09:58 AM', type:'success'},
  {id:3, action:'New Product',      detail:'AirMouse Pro added to catalog',                time:'09:12 AM', type:'add'},
  {id:4, action:'Customer Flagged', detail:'Unusual order pattern from IP 192.168.x.x',   time:'08:45 AM', type:'warning'},
  {id:5, action:'Order Cancelled',  detail:'#NT81234 cancelled & refunded $3,499',         time:'Yesterday', type:'error'},
  {id:6, action:'Inventory Alert',  detail:'HoloCam 360 restocked: +50 units',             time:'Yesterday', type:'success'},
];
