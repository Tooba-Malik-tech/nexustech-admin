import { useState, useEffect } from 'react';
import { KPI_STATS, MONTHLY_REVENUE, CATEGORY_BREAKDOWN, WEEKLY_ORDERS, ORDERS, ACTIVITY_LOG } from '../data/mockData.js';
import { fmt, STATUS_CONFIG } from '../utils/index.js';
import { useCountUp } from '../hooks/index.js';

// ── Stat Card ────────────────────────────────────────────────
function StatCard({ stat, index }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const t = setTimeout(() => setVisible(true), index * 100); return () => clearTimeout(t); }, [index]);

  return (
    <div style={{
      background: 'var(--bg3)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--r-lg)',
      padding: '22px',
      position: 'relative',
      overflow: 'hidden',
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(20px)',
      transition: 'all 0.5s ease',
      cursor: 'default',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = stat.color + '50';
        e.currentTarget.style.boxShadow = `0 0 30px ${stat.color}15`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Glow top border */}
      <div style={{
        position:'absolute', top:0, left:0, right:0,
        height:2,
        background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
        opacity: 0.6,
      }}/>

      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
        <div style={{
          width:40, height:40, borderRadius:10,
          background: stat.color + '18',
          border: `1px solid ${stat.color}30`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'1.1rem',
        }}>{stat.icon}</div>
        <div style={{
          display:'flex', alignItems:'center', gap:4,
          background: stat.change >= 0 ? 'rgba(16,185,129,0.12)' : 'rgba(255,77,109,0.12)',
          border: `1px solid ${stat.change >= 0 ? 'rgba(16,185,129,0.25)' : 'rgba(255,77,109,0.25)'}`,
          borderRadius:'50px', padding:'3px 10px',
        }}>
          <span style={{ fontSize:'0.65rem' }}>{stat.change >= 0 ? '▲' : '▼'}</span>
          <span style={{
            fontFamily:'var(--font-mono)', fontSize:'0.7rem', fontWeight:600,
            color: stat.change >= 0 ? '#10B981' : '#FF4D6D',
          }}>{Math.abs(stat.change)}%</span>
        </div>
      </div>

      <div style={{
        fontFamily:'var(--font-display)', fontWeight:900,
        fontSize:'1.85rem', color:'#fff', letterSpacing:'-0.03em', marginBottom:4,
      }}>{stat.value}</div>

      <div style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text3)' }}>
        {stat.label}
      </div>
      <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)', marginTop:2 }}>
        {stat.sub}
      </div>
    </div>
  );
}

// ── Revenue Bar Chart ────────────────────────────────────────
function RevenueChart() {
  const max = Math.max(...MONTHLY_REVENUE.map(d => d.revenue));
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{
      background:'var(--bg3)', border:'1px solid var(--border)',
      borderRadius:'var(--r-lg)', padding:'24px',
    }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
        <div>
          <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff' }}>Revenue Overview</h3>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--text3)', marginTop:2 }}>Last 7 months</p>
        </div>
        <div style={{ display:'flex', gap:16 }}>
          {[['Revenue','#00FFD1'],['Target','rgba(255,255,255,0.15)']].map(([l,c]) => (
            <div key={l} style={{ display:'flex', alignItems:'center', gap:6 }}>
              <div style={{ width:8, height:8, borderRadius:2, background:c }} />
              <span style={{ fontFamily:'var(--font-body)', fontSize:'0.72rem', color:'var(--text3)' }}>{l}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display:'flex', alignItems:'flex-end', gap:12, height:180 }}>
        {MONTHLY_REVENUE.map((d, i) => {
          const h = (d.revenue / max) * 160;
          const th = (d.target / max) * 160;
          const isHov = hovered === i;
          return (
            <div
              key={d.month}
              style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4, height:'100%', justifyContent:'flex-end', cursor:'default' }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              {isHov && (
                <div style={{
                  background:'var(--bg4)', border:'1px solid var(--border2)',
                  borderRadius:8, padding:'6px 10px', marginBottom:4,
                  fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'#fff',
                  whiteSpace:'nowrap',
                }}>
                  {fmt.compact(d.revenue)} · {d.orders} orders
                </div>
              )}
              <div style={{ width:'100%', display:'flex', alignItems:'flex-end', gap:2, justifyContent:'center', height:160 }}>
                {/* Target bar (ghost) */}
                <div style={{
                  width:'35%', height:th,
                  background:'rgba(255,255,255,0.07)',
                  borderRadius:'4px 4px 0 0',
                  border:'1px solid rgba(255,255,255,0.1)',
                }} />
                {/* Revenue bar */}
                <div style={{
                  width:'35%', height: isHov ? h + 4 : h,
                  background: isHov
                    ? 'linear-gradient(to top, #00FFD1, #7C3AED)'
                    : 'linear-gradient(to top, #00FFD1aa, #00FFD155)',
                  borderRadius:'4px 4px 0 0',
                  transition:'all 0.3s ease',
                  boxShadow: isHov ? '0 0 16px rgba(0,255,209,0.4)' : 'none',
                }} />
              </div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', color: isHov?'var(--cyan)':'var(--text4)' }}>{d.month}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Category Donut ────────────────────────────────────────────
function CategoryChart() {
  const [hov, setHov] = useState(null);
  const total = CATEGORY_BREAKDOWN.reduce((s,c) => s + c.value, 0);
  let cumulative = 0;

  const size = 140, cx = 70, cy = 70, r = 52, stroke = 18;
  const circumference = 2 * Math.PI * r;

  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:'24px' }}>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff', marginBottom:20 }}>Revenue by Category</h3>

      <div style={{ display:'flex', gap:24, alignItems:'center' }}>
        {/* SVG donut */}
        <svg width={size} height={size} style={{ flexShrink:0 }}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={stroke} />
          {CATEGORY_BREAKDOWN.map((cat, i) => {
            const pct = cat.value / total;
            const dashLen = pct * circumference;
            const offset = circumference - cumulative * circumference / total;
            cumulative += cat.value;
            const isHov = hov === i;
            return (
              <circle
                key={cat.name}
                cx={cx} cy={cy} r={r}
                fill="none"
                stroke={cat.color}
                strokeWidth={isHov ? stroke + 4 : stroke}
                strokeDasharray={`${dashLen} ${circumference - dashLen}`}
                strokeDashoffset={offset}
                transform={`rotate(-90 ${cx} ${cy})`}
                style={{ cursor:'default', transition:'stroke-width 0.2s' }}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
              />
            );
          })}
          <text x={cx} y={cy - 6} textAnchor="middle" fill="#fff" fontSize="14" fontFamily="Syne" fontWeight="900">
            {hov !== null ? `${CATEGORY_BREAKDOWN[hov].value}%` : '$4.2M'}
          </text>
          <text x={cx} y={cy + 12} textAnchor="middle" fill="rgba(255,255,255,0.35)" fontSize="9" fontFamily="DM Sans">
            {hov !== null ? CATEGORY_BREAKDOWN[hov].name : 'Total Revenue'}
          </text>
        </svg>

        {/* Legend */}
        <div style={{ flex:1, display:'flex', flexDirection:'column', gap:8 }}>
          {CATEGORY_BREAKDOWN.map((cat, i) => (
            <div
              key={cat.name}
              style={{
                display:'flex', alignItems:'center', gap:8,
                padding:'6px 8px', borderRadius:'var(--r-sm)',
                background: hov===i ? 'rgba(255,255,255,0.05)' : 'transparent',
                transition:'background 0.2s', cursor:'default',
              }}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
            >
              <div style={{ width:8, height:8, borderRadius:2, background:cat.color, flexShrink:0 }} />
              <span style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text2)', flex:1 }}>{cat.name}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:cat.color, fontWeight:600 }}>{cat.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Weekly Orders Sparkline ───────────────────────────────────
function WeeklyOrders() {
  const max = Math.max(...WEEKLY_ORDERS.map(d => d.orders));
  const [hov, setHov] = useState(null);
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:'24px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:20 }}>
        <div>
          <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff' }}>Weekly Orders</h3>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--text3)', marginTop:2 }}>This week · 526 total</p>
        </div>
        <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.2rem', color:'var(--cyan)' }}>+21%</span>
      </div>
      <div style={{ display:'flex', alignItems:'flex-end', gap:8, height:80 }}>
        {WEEKLY_ORDERS.map((d, i) => {
          const h = (d.orders / max) * 68;
          const isHov = hov === i;
          return (
            <div key={d.day} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4, justifyContent:'flex-end', height:'100%' }}
              onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)}>
              {isHov && <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.6rem', color:'var(--cyan)' }}>{d.orders}</div>}
              <div style={{
                width:'100%', height:h,
                background: isHov ? 'var(--cyan)' : 'rgba(0,255,209,0.3)',
                borderRadius:'3px 3px 0 0',
                transition:'all 0.2s',
                boxShadow: isHov ? '0 0 10px rgba(0,255,209,0.5)' : 'none',
              }}/>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.6rem', color:'var(--text4)' }}>{d.day}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Recent Orders ─────────────────────────────────────────────
function RecentOrders({ onNavigate }) {
  const recent = ORDERS.slice(0, 6);
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:'24px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
        <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff' }}>Recent Orders</h3>
        <button
          onClick={() => onNavigate('orders')}
          style={{ background:'transparent', border:'none', color:'var(--cyan)', fontFamily:'var(--font-body)', fontSize:'0.78rem', cursor:'pointer' }}
        >View all →</button>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
        {recent.map(o => {
          const sc = STATUS_CONFIG[o.status];
          return (
            <div key={o.id} style={{
              display:'flex', alignItems:'center', gap:12,
              padding:'10px 10px', borderRadius:'var(--r-md)',
              transition:'background 0.15s', cursor:'default',
            }}
              onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.03)'}
              onMouseLeave={e => e.currentTarget.style.background='transparent'}
            >
              <span style={{ fontSize:'1.2rem' }}>{o.productEmoji}</span>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ fontFamily:'var(--font-body)', fontSize:'0.82rem', color:'var(--text1)', fontWeight:500 }}>{o.customer}</div>
                <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text3)' }}>{o.id} · {o.product}</div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', fontWeight:700, color:'#fff' }}>{fmt.currency(o.total)}</div>
                <span style={{
                  fontFamily:'var(--font-body)', fontSize:'0.62rem', fontWeight:600,
                  color:sc.color, background:sc.bg,
                  padding:'1px 7px', borderRadius:'50px',
                }}>{sc.label}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Activity Log ──────────────────────────────────────────────
function ActivityLog() {
  const TYPE_COLORS = { edit:'#3B82F6', success:'#10B981', add:'#00FFD1', warning:'#FFB800', error:'#FF4D6D' };
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:'24px' }}>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff', marginBottom:18 }}>Activity Log</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
        {ACTIVITY_LOG.map((item, i) => (
          <div key={item.id} style={{ display:'flex', gap:14, paddingBottom:14, position:'relative' }}>
            {i < ACTIVITY_LOG.length-1 && <div style={{ position:'absolute', left:9, top:20, bottom:0, width:1, background:'var(--border)' }} />}
            <div style={{
              width:18, height:18, borderRadius:'50%',
              background:TYPE_COLORS[item.type]+'22',
              border:`1px solid ${TYPE_COLORS[item.type]}55`,
              display:'flex', alignItems:'center', justifyContent:'center',
              flexShrink:0, marginTop:2, zIndex:1,
            }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:TYPE_COLORS[item.type] }} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text2)', fontWeight:500 }}>{item.action}</div>
              <div style={{ fontFamily:'var(--font-body)', fontSize:'0.72rem', color:'var(--text3)', marginTop:1 }}>{item.detail}</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', color:'var(--text4)', marginTop:3 }}>{item.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Dashboard ────────────────────────────────────────────
export default function Dashboard({ onNavigate }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:24, animation:'fadeIn 0.4s ease' }}>
      {/* KPI Grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:16 }}>
        {KPI_STATS.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
      </div>

      {/* Charts row */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:20 }}>
        <RevenueChart />
        <CategoryChart />
      </div>

      {/* Bottom row */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:20 }}>
        <WeeklyOrders />
        <RecentOrders onNavigate={onNavigate} />
        <ActivityLog />
      </div>
    </div>
  );
}
