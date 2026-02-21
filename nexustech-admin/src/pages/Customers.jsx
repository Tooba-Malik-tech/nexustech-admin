import { useState } from 'react';
import { CUSTOMERS } from '../data/mockData.js';
import { fmt, STATUS_CONFIG, TIER_CONFIG } from '../utils/index.js';
import { useSort, usePagination, useDebounce } from '../hooks/index.js';

export default function Customers() {
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [selected, setSelected] = useState([]);
  const dSearch = useDebounce(search, 250);

  const filtered = CUSTOMERS.filter(c => {
    const q = dSearch.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.country.toLowerCase().includes(q);
    const matchTier = tierFilter === 'all' || c.tier === tierFilter;
    return matchSearch && matchTier;
  });

  const { sorted, key, dir, toggle } = useSort(filtered, 'totalSpent');
  const { paginated, page, setPage, totalPages, total } = usePagination(sorted, 8);

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  const SortBtn = ({ col, label }) => (
    <button onClick={() => toggle(col)} style={{ background:'transparent', border:'none', color:key===col?'var(--cyan)':'var(--text3)', fontFamily:'var(--font-body)', fontSize:'0.72rem', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:4, textTransform:'uppercase', letterSpacing:'0.06em' }}>
      {label}{key===col && <span style={{ fontSize:'0.58rem' }}>{dir==='asc'?'▲':'▼'}</span>}
    </button>
  );

  return (
    <div style={{ animation:'fadeIn 0.4s ease' }}>
      {/* Summary */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
        {[
          {label:'Total Customers', value:CUSTOMERS.length,                             color:'var(--cyan)'},
          {label:'VIP Members',     value:CUSTOMERS.filter(c=>c.tier==='VIP').length,   color:'var(--gold)'},
          {label:'Gold Members',    value:CUSTOMERS.filter(c=>c.tier==='Gold').length,  color:'var(--orange)'},
          {label:'Total LTV',       value:fmt.compact(CUSTOMERS.reduce((s,c)=>s+c.totalSpent,0)), color:'var(--green)'},
        ].map(s => (
          <div key={s.label} style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'14px 18px' }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text3)', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:900, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', overflow:'hidden' }}>
        {/* Controls */}
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
          <input
            placeholder="Search customers..."
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex:1, minWidth:200, background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'8px 14px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none' }}
          />
          <div style={{ display:'flex', gap:6 }}>
            {['all','VIP','Gold','Standard'].map(t => {
              const tc = TIER_CONFIG[t];
              return (
                <button key={t} onClick={() => setTierFilter(t)} style={{
                  background: tierFilter===t ? (tc?.color||'var(--cyan)')+'22' : 'transparent',
                  border:`1px solid ${tierFilter===t?(tc?.color||'var(--cyan)')+'55':'var(--border)'}`,
                  borderRadius:'50px', padding:'5px 14px',
                  color: tierFilter===t?(tc?.color||'var(--cyan)'):'var(--text3)',
                  fontFamily:'var(--font-body)', fontSize:'0.75rem', cursor:'pointer', transition:'var(--t)',
                }}>
                  {tc && <span style={{ marginRight:4 }}>{tc.icon}</span>}{t}
                </button>
              );
            })}
          </div>
          {selected.length > 0 && (
            <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--cyan)', marginLeft:'auto' }}>{selected.length} selected</span>
          )}
        </div>

        {/* Table */}
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid var(--border)' }}>
                <th style={{ padding:'12px 20px', width:40 }}>
                  <input type="checkbox" onChange={() => {}} style={{ cursor:'pointer' }} />
                </th>
                {[['name','Customer'],['country','Location'],['tier','Tier'],['totalOrders','Orders'],['totalSpent','LTV'],['lastOrder','Last Order'],['status','Status']].map(([col,label]) => (
                  <th key={col} style={{ padding:'12px 14px', textAlign:'left' }}>
                    <SortBtn col={col} label={label} />
                  </th>
                ))}
                <th style={{ padding:'12px 14px' }}>
                  <span style={{ fontFamily:'var(--font-body)', fontSize:'0.72rem', fontWeight:600, color:'var(--text3)', textTransform:'uppercase', letterSpacing:'0.06em' }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((c, i) => {
                const sc = STATUS_CONFIG[c.status];
                const tc = TIER_CONFIG[c.tier];
                const isSel = selected.includes(c.id);
                return (
                  <tr key={c.id} style={{
                    borderBottom:'1px solid rgba(255,255,255,0.03)',
                    background: isSel?'rgba(0,255,209,0.04)':'transparent',
                    transition:'background 0.15s',
                    animation:`fadeUp 0.4s ease ${i*0.04}s both`,
                  }}
                    onMouseEnter={e => { if(!isSel) e.currentTarget.style.background='rgba(255,255,255,0.02)'; }}
                    onMouseLeave={e => { if(!isSel) e.currentTarget.style.background='transparent'; }}
                  >
                    <td style={{ padding:'12px 20px' }}>
                      <input type="checkbox" checked={isSel} onChange={() => toggleSelect(c.id)} style={{ cursor:'pointer' }} />
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                        <div style={{ width:34, height:34, borderRadius:9, background:'linear-gradient(135deg,var(--bg4),var(--bg2))', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.1rem', border:'1px solid var(--border)', flexShrink:0 }}>{c.avatar}</div>
                        <div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:'0.82rem', color:'var(--text1)', fontWeight:500 }}>{c.name}</div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:'0.68rem', color:'var(--text3)' }}>{c.email}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text2)' }}>{c.country}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-body)', fontSize:'0.78rem', fontWeight:700, color:tc.color }}>
                        {tc.icon} {c.tier}
                      </span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-display)', fontSize:'0.85rem', fontWeight:700, color:'var(--text2)' }}>{c.totalOrders}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', fontWeight:700, color:'var(--cyan)' }}>{fmt.currency(c.totalSpent)}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--text3)' }}>{fmt.date(c.lastOrder)}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ background:sc.bg, color:sc.color, border:`1px solid ${sc.color}44`, borderRadius:'50px', padding:'3px 10px', fontFamily:'var(--font-body)', fontSize:'0.68rem', fontWeight:600 }}>{sc.label}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', gap:6 }}>
                        {['👁️','✉️','🚫'].map(icon => (
                          <button key={icon} style={{ background:'rgba(255,255,255,0.04)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', width:28, height:28, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.75rem', cursor:'pointer', transition:'var(--t)' }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(0,255,209,0.4)'; e.currentTarget.style.background='rgba(0,255,209,0.08)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='rgba(255,255,255,0.04)'; }}
                          >{icon}</button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding:'14px 20px', borderTop:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--text3)' }}>Showing {(page-1)*8+1}–{Math.min(page*8,total)} of {total} customers</span>
          <div style={{ display:'flex', gap:4 }}>
            <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'5px 12px', color:page===1?'var(--text4)':'var(--text2)', cursor:page===1?'default':'pointer', fontFamily:'var(--font-body)', fontSize:'0.78rem' }}>← Prev</button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(p => (
              <button key={p} onClick={() => setPage(p)} style={{ background:page===p?'var(--cyan)':'rgba(255,255,255,0.05)', border:`1px solid ${page===p?'var(--cyan)':'var(--border)'}`, borderRadius:'var(--r-sm)', padding:'5px 10px', color:page===p?'#04040f':'var(--text2)', cursor:'pointer', fontFamily:'var(--font-mono)', fontSize:'0.75rem', fontWeight:page===p?700:400 }}>{p}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'5px 12px', color:page===totalPages?'var(--text4)':'var(--text2)', cursor:page===totalPages?'default':'pointer', fontFamily:'var(--font-body)', fontSize:'0.78rem' }}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
