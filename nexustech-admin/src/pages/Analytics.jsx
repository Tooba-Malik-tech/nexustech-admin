import { useState } from 'react';
import { MONTHLY_REVENUE, CATEGORY_BREAKDOWN, TRAFFIC_SOURCES, KPI_STATS } from '../data/mockData.js';
import { fmt } from '../utils/index.js';

function LineChart() {
  const max = Math.max(...MONTHLY_REVENUE.map(d => d.revenue));
  const w = 600, h = 200, pad = 40;
  const pts = MONTHLY_REVENUE.map((d, i) => {
    const x = pad + (i / (MONTHLY_REVENUE.length - 1)) * (w - pad * 2);
    const y = h - pad - ((d.revenue / max) * (h - pad * 2));
    return { x, y, ...d };
  });
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const area = `${path} L ${pts[pts.length-1].x} ${h-pad} L ${pts[0].x} ${h-pad} Z`;
  const [hov, setHov] = useState(null);

  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:24 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:20 }}>
        <div>
          <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, color:'#fff', fontSize:'1rem' }}>Revenue Trend</h3>
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--text3)' }}>7-month overview</p>
        </div>
        <div style={{ fontFamily:'var(--font-display)', fontWeight:900, fontSize:'1.3rem', color:'var(--cyan)' }}>
          {fmt.compact(MONTHLY_REVENUE.reduce((s,d)=>s+d.revenue,0))}
        </div>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} style={{ width:'100%', height:'auto', overflow:'visible' }}>
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00FFD1" stopOpacity="0.3"/>
            <stop offset="100%" stopColor="#00FFD1" stopOpacity="0"/>
          </linearGradient>
        </defs>
        {/* Grid lines */}
        {[0.25,0.5,0.75,1].map(t => (
          <line key={t} x1={pad} y1={pad+(1-t)*(h-pad*2)} x2={w-pad} y2={pad+(1-t)*(h-pad*2)}
            stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        ))}
        {/* Area */}
        <path d={area} fill="url(#lineGrad)" />
        {/* Line */}
        <path d={path} fill="none" stroke="#00FFD1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Points */}
        {pts.map((p, i) => (
          <g key={i} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} style={{ cursor:'default' }}>
            <circle cx={p.x} cy={p.y} r={hov===i?6:4} fill={hov===i?'#00FFD1':'var(--bg3)'} stroke="#00FFD1" strokeWidth="2" />
            {hov===i && (
              <g>
                <rect x={p.x-50} y={p.y-38} width={100} height={28} rx={6} fill="var(--bg4)" stroke="var(--border2)" strokeWidth="1"/>
                <text x={p.x} y={p.y-28} textAnchor="middle" fill="#fff" fontSize="10" fontFamily="JetBrains Mono">{fmt.compact(p.revenue)}</text>
                <text x={p.x} y={p.y-16} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="8" fontFamily="DM Sans">{p.orders} orders</text>
              </g>
            )}
            <text x={p.x} y={h-pad+16} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="DM Sans">{p.month}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function TrafficTable() {
  const total = TRAFFIC_SOURCES.reduce((s,t) => s+t.sessions, 0);
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:24 }}>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, color:'#fff', fontSize:'1rem', marginBottom:20 }}>Traffic Sources</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {TRAFFIC_SOURCES.map((t, i) => {
          const pct = ((t.sessions/total)*100).toFixed(1);
          return (
            <div key={t.source} style={{ animation:`fadeUp 0.4s ease ${i*0.07}s both` }}>
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <div style={{ width:8, height:8, borderRadius:2, background:t.color, flexShrink:0 }}/>
                  <span style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text2)' }}>{t.source}</span>
                </div>
                <div style={{ display:'flex', gap:16 }}>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--text3)' }}>{fmt.number(t.sessions)}</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:t.color, minWidth:36, textAlign:'right' }}>{t.conversion}%</span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--text4)', minWidth:32, textAlign:'right' }}>{pct}%</span>
                </div>
              </div>
              <div style={{ height:5, background:'rgba(255,255,255,0.05)', borderRadius:3 }}>
                <div style={{ height:'100%', width:`${pct}%`, background:t.color, borderRadius:3, transition:'width 1s ease', opacity:0.8 }}/>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop:14, paddingTop:12, borderTop:'1px solid var(--border)' }}>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)' }}>Source</span>
        <div style={{ display:'flex', gap:16 }}>
          {['Sessions','Conv.','Share'].map(l => <span key={l} style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)' }}>{l}</span>)}
        </div>
      </div>
    </div>
  );
}

function KPICards() {
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', padding:24 }}>
      <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, color:'#fff', fontSize:'1rem', marginBottom:18 }}>Performance Metrics</h3>
      <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
        {KPI_STATS.map(s => (
          <div key={s.label} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 12px', background:'rgba(255,255,255,0.03)', borderRadius:'var(--r-md)', border:'1px solid var(--border)' }}>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ fontSize:'1rem' }}>{s.icon}</span>
              <span style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text2)' }}>{s.label}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <span style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.95rem', color:s.color }}>{s.value}</span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color: s.change>=0?'#10B981':'#FF4D6D', background: s.change>=0?'rgba(16,185,129,0.1)':'rgba(255,77,109,0.1)', padding:'2px 7px', borderRadius:'50px' }}>
                {s.change>=0?'+':''}{s.change}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Analytics() {
  const [period, setPeriod] = useState('7M');
  return (
    <div style={{ animation:'fadeIn 0.4s ease' }}>
      <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:16, gap:6 }}>
        {['7D','30D','3M','7M','1Y'].map(p => (
          <button key={p} onClick={() => setPeriod(p)} style={{ background:period===p?'rgba(0,255,209,0.15)':'transparent', border:`1px solid ${period===p?'rgba(0,255,209,0.4)':'var(--border)'}`, borderRadius:'var(--r-sm)', padding:'5px 12px', color:period===p?'var(--cyan)':'var(--text3)', fontFamily:'var(--font-mono)', fontSize:'0.72rem', cursor:'pointer', transition:'var(--t)' }}>{p}</button>
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:20, marginBottom:20 }}>
        <LineChart />
        <KPICards />
      </div>
      <TrafficTable />
    </div>
  );
}
