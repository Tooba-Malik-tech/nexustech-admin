import { useState } from 'react';
import { PRODUCTS } from '../data/mockData.js';
import { fmt, STATUS_CONFIG } from '../utils/index.js';

export default function Inventory() {
  const [products, setProducts] = useState(PRODUCTS);

  const updateStock = (id, delta) => {
    setProducts(prev => prev.map(p => p.id===id ? {...p, stock:Math.max(0,p.stock+delta)} : p));
  };

  const totalValue = products.reduce((s,p) => s + p.price*p.stock, 0);
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 10).length;
  const outOfStock = products.filter(p => p.stock === 0).length;

  return (
    <div style={{ animation:'fadeIn 0.4s ease' }}>
      {/* Summary */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:20 }}>
        {[
          {label:'Total SKUs',      value:products.length,      color:'var(--cyan)'},
          {label:'Inventory Value', value:fmt.compact(totalValue), color:'var(--green)'},
          {label:'Low Stock',       value:lowStock,             color:'var(--gold)'},
          {label:'Out of Stock',    value:outOfStock,           color:'var(--pink)'},
        ].map(s => (
          <div key={s.label} style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'14px 18px' }}>
            <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text3)', marginBottom:4 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.5rem', fontWeight:900, color:s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Inventory table */}
      <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', overflow:'hidden' }}>
        <div style={{ padding:'16px 20px', borderBottom:'1px solid var(--border)' }}>
          <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1rem', color:'#fff' }}>Stock Levels</h3>
        </div>
        <table style={{ width:'100%', borderCollapse:'collapse' }}>
          <thead>
            <tr style={{ borderBottom:'1px solid var(--border)' }}>
              {['Product','Category','Price','Stock Level','Value','Status','Adjust'].map(h => (
                <th key={h} style={{ padding:'11px 16px', textAlign:'left', fontFamily:'var(--font-body)', fontSize:'0.72rem', fontWeight:600, color:'var(--text3)', textTransform:'uppercase', letterSpacing:'0.06em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((p, i) => {
              const sc = STATUS_CONFIG[p.status];
              const stockPct = Math.min((p.stock/200)*100, 100);
              const stockColor = p.stock===0?'#FF4D6D':p.stock<=5?'#FF4D6D':p.stock<=20?'#FFB800':'#10B981';
              return (
                <tr key={p.id} style={{ borderBottom:'1px solid rgba(255,255,255,0.03)', transition:'background 0.15s', animation:`fadeUp 0.4s ease ${i*0.04}s both` }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.02)'}
                  onMouseLeave={e => e.currentTarget.style.background='transparent'}
                >
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:'1.3rem' }}>{p.emoji}</span>
                      <span style={{ fontFamily:'var(--font-body)', fontSize:'0.82rem', color:'var(--text1)', fontWeight:500 }}>{p.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <span style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)' }}>{p.category}</span>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <span style={{ fontFamily:'var(--font-display)', fontSize:'0.85rem', fontWeight:700, color:'var(--cyan)' }}>{fmt.currency(p.price)}</span>
                  </td>
                  <td style={{ padding:'12px 16px', minWidth:160 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <div style={{ flex:1, height:6, background:'rgba(255,255,255,0.06)', borderRadius:3 }}>
                        <div style={{ height:'100%', width:`${stockPct}%`, background:stockColor, borderRadius:3, transition:'width 0.5s' }}/>
                      </div>
                      <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.72rem', color:stockColor, minWidth:28, textAlign:'right', fontWeight:600 }}>{p.stock}</span>
                    </div>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.78rem', color:'var(--text2)' }}>{fmt.currency(p.price*p.stock)}</span>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <span style={{ background:sc.bg, color:sc.color, border:`1px solid ${sc.color}44`, borderRadius:'50px', padding:'2px 9px', fontFamily:'var(--font-body)', fontSize:'0.65rem', fontWeight:600 }}>{sc.label}</span>
                  </td>
                  <td style={{ padding:'12px 16px' }}>
                    <div style={{ display:'flex', gap:5, alignItems:'center' }}>
                      <button onClick={() => updateStock(p.id,-10)} style={{ background:'rgba(255,77,109,0.1)', border:'1px solid rgba(255,77,109,0.25)', borderRadius:'var(--r-sm)', padding:'4px 9px', color:'#FF4D6D', fontFamily:'var(--font-mono)', fontSize:'0.75rem', cursor:'pointer', fontWeight:700 }}>-10</button>
                      <button onClick={() => updateStock(p.id,-1)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'4px 9px', color:'var(--text2)', fontFamily:'var(--font-mono)', fontSize:'0.75rem', cursor:'pointer' }}>-1</button>
                      <button onClick={() => updateStock(p.id,+1)} style={{ background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-sm)', padding:'4px 9px', color:'var(--text2)', fontFamily:'var(--font-mono)', fontSize:'0.75rem', cursor:'pointer' }}>+1</button>
                      <button onClick={() => updateStock(p.id,+50)} style={{ background:'rgba(16,185,129,0.1)', border:'1px solid rgba(16,185,129,0.25)', borderRadius:'var(--r-sm)', padding:'4px 9px', color:'#10B981', fontFamily:'var(--font-mono)', fontSize:'0.75rem', cursor:'pointer', fontWeight:700 }}>+50</button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
