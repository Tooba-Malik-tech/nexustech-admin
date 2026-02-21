import { useState, useMemo } from 'react';
import { ORDERS } from '../data/mockData.js';
import { fmt, STATUS_CONFIG } from '../utils/index.js';
import { useSort, usePagination, useDebounce } from '../hooks/index.js';

const STATUS_OPTIONS = ['all','delivered','processing','shipped','pending','cancelled'];

export default function Orders() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState([]);
  const [orders, setOrders] = useState(ORDERS);
  const dSearch = useDebounce(search, 250);

  const filtered = useMemo(() => {
    let list = orders;
    if (dSearch) {
      const q = dSearch.toLowerCase();
      list = list.filter(o =>
        o.customer.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'all') list = list.filter(o => o.status === statusFilter);
    return list;
  }, [orders, dSearch, statusFilter]);

  const { sorted, key, dir, toggle } = useSort(filtered, 'orderId');
  const { paginated, page, setPage, totalPages, total } = usePagination(sorted, 10);

  const toggleSelect = (id) => setSelected(prev => prev.includes(id) ? prev.filter(x => x!==id) : [...prev, id]);
  const toggleAll = () => setSelected(paginated.map(o => o.id).every(id => selected.includes(id)) ? [] : paginated.map(o => o.id));

  const updateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? {...o, status: newStatus} : o));
  };

  const SortBtn = ({ col, label }) => (
    <button onClick={() => toggle(col)} style={{
      background:'transparent', border:'none', color: key===col?'var(--cyan)':'var(--text3)',
      fontFamily:'var(--font-body)', fontSize:'0.75rem', fontWeight:600,
      cursor:'pointer', display:'flex', alignItems:'center', gap:4,
      letterSpacing:'0.06em', textTransform:'uppercase',
    }}>
      {label}
      {key===col && <span style={{ fontSize:'0.6rem' }}>{dir==='asc'?'▲':'▼'}</span>}
    </button>
  );

  const totalRevenue = filtered.reduce((s,o) => s + o.total, 0);

  return (
    <div style={{ animation:'fadeIn 0.4s ease' }}>
      {/* Summary row */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
        {[
          {label:'Total Orders', value:fmt.number(orders.length), color:'#00FFD1'},
          {label:'Revenue',      value:fmt.compact(orders.reduce((s,o)=>s+o.total,0)), color:'#7C3AED'},
          {label:'Pending',      value:orders.filter(o=>o.status==='pending').length,  color:'#FFB800'},
          {label:'Cancelled',    value:orders.filter(o=>o.status==='cancelled').length,color:'#FF4D6D'},
        ].map(s => (
          <div key={s.label} style={{
            background:'var(--bg3)', border:'1px solid var(--border)',
            borderRadius:'var(--r-md)', padding:'14px 18px',
          }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text3)', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.4rem', fontWeight:900, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div style={{
        background:'var(--bg3)', border:'1px solid var(--border)',
        borderRadius:'var(--r-lg)', overflow:'hidden',
      }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)', display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
          {/* Search */}
          <div style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'7px 14px', flex:1, minWidth:200 }}>
            <span style={{ opacity:0.4 }}>🔍</span>
            <input
              placeholder="Search by order, customer, product..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ background:'transparent', border:'none', outline:'none', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', width:'100%' }}
            />
            {search && <button onClick={() => setSearch('')} style={{ background:'transparent', border:'none', color:'var(--text3)', cursor:'pointer', fontSize:'0.75rem' }}>✕</button>}
          </div>

          {/* Status filter */}
          <div style={{ display:'flex', gap:6 }}>
            {STATUS_OPTIONS.map(s => {
              const sc = STATUS_CONFIG[s];
              return (
                <button key={s} onClick={() => setStatusFilter(s)} style={{
                  background: statusFilter===s ? (sc?.color||'#00FFD1')+'22' : 'transparent',
                  border: `1px solid ${statusFilter===s ? (sc?.color||'#00FFD1')+'55' : 'var(--border)'}`,
                  borderRadius:'50px', padding:'5px 12px',
                  color: statusFilter===s ? (sc?.color||'#00FFD1') : 'var(--text3)',
                  fontFamily:'var(--font-body)', fontSize:'0.75rem', fontWeight:600,
                  cursor:'pointer', transition:'var(--t)',
                  textTransform:'capitalize',
                }}>{s}</button>
              );
            })}
          </div>

          {selected.length > 0 && (
            <div style={{ display:'flex', gap:8, marginLeft:'auto' }}>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', color:'var(--cyan)', alignSelf:'center' }}>{selected.length} selected</span>
              <button style={{ background:'rgba(255,77,109,0.1)', border:'1px solid rgba(255,77,109,0.3)', borderRadius:'var(--r-sm)', padding:'5px 12px', color:'#FF4D6D', fontFamily:'var(--font-body)', fontSize:'0.75rem', cursor:'pointer' }}>
                Delete
              </button>
            </div>
          )}
        </div>

        {/* Table */}
        <div style={{ overflowX:'auto' }}>
          <table style={{ width:'100%', borderCollapse:'collapse' }}>
            <thead>
              <tr style={{ borderBottom:'1px solid var(--border)' }}>
                <th style={{ padding:'12px 20px', width:40 }}>
                  <input type="checkbox" checked={paginated.every(o => selected.includes(o.id))} onChange={toggleAll} style={{ cursor:'pointer' }} />
                </th>
                {[['orderId','Order'],['customer','Customer'],['product','Product'],['total','Total'],['status','Status'],['date','Date']].map(([col,label]) => (
                  <th key={col} style={{ padding:'12px 14px', textAlign:'left' }}>
                    <SortBtn col={col} label={label} />
                  </th>
                ))}
                <th style={{ padding:'12px 14px', textAlign:'left' }}>
                  <span style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', fontWeight:600, color:'var(--text3)', textTransform:'uppercase', letterSpacing:'0.06em' }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((o, i) => {
                const sc = STATUS_CONFIG[o.status];
                const isSelected = selected.includes(o.id);
                return (
                  <tr key={o.id} style={{
                    borderBottom:'1px solid rgba(255,255,255,0.03)',
                    background: isSelected ? 'rgba(0,255,209,0.04)' : 'transparent',
                    transition:'background 0.15s',
                    animation:`fadeUp 0.4s ease ${i*0.03}s both`,
                  }}
                    onMouseEnter={e => { if(!isSelected) e.currentTarget.style.background='rgba(255,255,255,0.02)'; }}
                    onMouseLeave={e => { if(!isSelected) e.currentTarget.style.background='transparent'; }}
                  >
                    <td style={{ padding:'12px 20px' }}>
                      <input type="checkbox" checked={isSelected} onChange={() => toggleSelect(o.id)} style={{ cursor:'pointer' }} />
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.75rem', color:'var(--cyan)' }}>{o.id}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                        <span style={{ fontSize:'1.1rem' }}>{o.avatar}</span>
                        <div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:'0.82rem', color:'var(--text1)', fontWeight:500 }}>{o.customer}</div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:'0.68rem', color:'var(--text3)' }}>{o.country}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', alignItems:'center', gap:6 }}>
                        <span>{o.productEmoji}</span>
                        <div>
                          <div style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color:'var(--text2)' }}>{o.product}</div>
                          <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)' }}>Qty: {o.qty}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', fontWeight:700, color:'#fff' }}>{fmt.currency(o.total)}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <select
                        value={o.status}
                        onChange={e => updateStatus(o.id, e.target.value)}
                        style={{
                          background:sc.bg, border:`1px solid ${sc.color}44`,
                          borderRadius:'50px', padding:'3px 10px',
                          color:sc.color, fontFamily:'var(--font-body)',
                          fontSize:'0.72rem', fontWeight:600,
                          cursor:'pointer', outline:'none',
                        }}
                      >
                        {Object.entries(STATUS_CONFIG).map(([k,v]) => (
                          <option key={k} value={k} style={{ background:'var(--bg3)', color:v.color }}>{v.label}</option>
                        ))}
                      </select>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:'var(--text3)' }}>{fmt.date(o.date)}</span>
                    </td>
                    <td style={{ padding:'12px 14px' }}>
                      <div style={{ display:'flex', gap:6 }}>
                        {['👁️','✏️','🗑️'].map(icon => (
                          <button key={icon} style={{
                            background:'rgba(255,255,255,0.04)', border:'1px solid var(--border)',
                            borderRadius:'var(--r-sm)', width:28, height:28,
                            display:'flex', alignItems:'center', justifyContent:'center',
                            fontSize:'0.75rem', cursor:'pointer', transition:'var(--t)',
                          }}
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
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'var(--text3)' }}>
            Showing {(page-1)*10+1}–{Math.min(page*10, total)} of {total} orders · {fmt.currency(totalRevenue)} total
          </span>
          <div style={{ display:'flex', gap:4 }}>
            <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'5px 12px', color: page===1?'var(--text4)':'var(--text2)', cursor: page===1?'default':'pointer', fontFamily:'var(--font-body)', fontSize:'0.78rem' }}>← Prev</button>
            {Array.from({length:Math.min(totalPages,5)}, (_,i) => {
              const p = i+1;
              return (
                <button key={p} onClick={() => setPage(p)} style={{ background: page===p?'var(--cyan)':'rgba(255,255,255,0.05)', border:`1px solid ${page===p?'var(--cyan)':'var(--border)'}`, borderRadius:'var(--r-sm)', padding:'5px 10px', color: page===p?'#04040f':'var(--text2)', cursor:'pointer', fontFamily:'var(--font-mono)', fontSize:'0.75rem', fontWeight: page===p?700:400 }}>{p}</button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'5px 12px', color: page===totalPages?'var(--text4)':'var(--text2)', cursor: page===totalPages?'default':'pointer', fontFamily:'var(--font-body)', fontSize:'0.78rem' }}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
