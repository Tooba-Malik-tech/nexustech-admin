import { useState } from 'react';
import { PRODUCTS as INITIAL } from '../data/mockData.js';
import { fmt, STATUS_CONFIG } from '../utils/index.js';
import { useSort } from '../hooks/index.js';

function ProductModal({ product, onSave, onClose }) {
  const [form, setForm] = useState(product || {
    name:'', category:'Smartphones', price:'', stock:'', status:'active', emoji:'📱', badge:'', description:'',
  });
  const set = (k, v) => setForm(f => ({...f, [k]:v}));
  const isNew = !product;

  const categories = ['Smartphones','Laptops','Tablets','Wearables','Audio','XR / VR','Networking','Cameras','Accessories'];
  const emojis = ['📱','💻','📲','⌚','🎧','🥽','📡','📷','🖥️','🖱️','⌨️','🖨️'];

  return (
    <div style={{
      position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(8px)',
      zIndex:500, display:'flex', alignItems:'center', justifyContent:'center', padding:20,
    }} onClick={onClose}>
      <div style={{
        background:'var(--bg3)', border:'1px solid var(--border2)',
        borderRadius:'var(--r-xl)', padding:32, width:'100%', maxWidth:540,
        animation:'scaleIn 0.3s ease',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
          <h2 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.2rem', color:'#fff' }}>
            {isNew ? '+ Add New Product' : '✏️ Edit Product'}
          </h2>
          <button onClick={onClose} style={{ background:'rgba(255,255,255,0.06)', border:'1px solid var(--border)', borderRadius:'50%', width:32, height:32, color:'var(--text3)', cursor:'pointer', fontSize:'0.85rem' }}>✕</button>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          {/* Emoji picker */}
          <div style={{ gridColumn:'1/-1' }}>
            <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>Product Icon</label>
            <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
              {emojis.map(e => (
                <button key={e} onClick={() => set('emoji',e)} style={{
                  width:36, height:36, borderRadius:'var(--r-sm)',
                  background: form.emoji===e ? 'rgba(0,255,209,0.15)' : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${form.emoji===e ? 'var(--cyan)' : 'var(--border)'}`,
                  fontSize:'1.1rem', cursor:'pointer', transition:'var(--t)',
                }}>{e}</button>
              ))}
            </div>
          </div>

          {[
            {key:'name',     label:'Product Name', type:'text',   col:'1/-1', placeholder:'e.g. NeuraPhone X2'},
            {key:'price',    label:'Price ($)',    type:'number', placeholder:'1299'},
            {key:'stock',    label:'Stock Units',  type:'number', placeholder:'50'},
            {key:'badge',    label:'Badge Label',  type:'text',   placeholder:'NEW, HOT, SALE...'},
          ].map(f => (
            <div key={f.key} style={{ gridColumn: f.col || 'auto' }}>
              <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>{f.label}</label>
              <input
                type={f.type} value={form[f.key]} placeholder={f.placeholder}
                onChange={e => set(f.key, f.type==='number'?Number(e.target.value):e.target.value)}
                style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 12px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none', transition:'border-color 0.2s' }}
                onFocus={e => e.target.style.borderColor='rgba(0,255,209,0.5)'}
                onBlur={e => e.target.style.borderColor='var(--border)'}
              />
            </div>
          ))}

          {/* Category */}
          <div>
            <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>Category</label>
            <select value={form.category} onChange={e => set('category',e.target.value)}
              style={{ width:'100%', background:'var(--bg4)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 12px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none', cursor:'pointer' }}>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Status */}
          <div>
            <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>Status</label>
            <select value={form.status} onChange={e => set('status',e.target.value)}
              style={{ width:'100%', background:'var(--bg4)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 12px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none', cursor:'pointer' }}>
              {['active','paused','out'].map(s => <option key={s} value={s}>{STATUS_CONFIG[s].label}</option>)}
            </select>
          </div>

          {/* Description */}
          <div style={{ gridColumn:'1/-1' }}>
            <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>Description</label>
            <textarea
              value={form.description} onChange={e => set('description',e.target.value)}
              placeholder="Short product description..."
              rows={3}
              style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 12px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none', resize:'vertical', transition:'border-color 0.2s' }}
              onFocus={e => e.target.style.borderColor='rgba(0,255,209,0.5)'}
              onBlur={e => e.target.style.borderColor='var(--border)'}
            />
          </div>
        </div>

        <div style={{ display:'flex', gap:10, marginTop:24, justifyContent:'flex-end' }}>
          <button onClick={onClose} style={{ background:'transparent', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'10px 20px', color:'var(--text2)', fontFamily:'var(--font-body)', fontSize:'0.85rem', cursor:'pointer' }}>Cancel</button>
          <button onClick={() => { onSave(form); onClose(); }} style={{
            background:'linear-gradient(135deg,var(--cyan),var(--purple))',
            border:'none', borderRadius:'var(--r-md)', padding:'10px 24px',
            color:'#04040f', fontFamily:'var(--font-display)', fontWeight:800,
            fontSize:'0.85rem', cursor:'pointer',
          }}>
            {isNew ? '+ Add Product' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [products, setProducts] = useState(INITIAL);
  const [modal, setModal] = useState(null); // null | 'add' | product
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const filtered = products.filter(p => {
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    const matchCat = catFilter === 'all' || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const { sorted } = useSort(filtered, 'id');

  const handleSave = (form) => {
    if (modal === 'add') {
      setProducts(prev => [...prev, { ...form, id: Date.now(), sold:0, rating:0, reviews:0, revenue:0, originalPrice:form.price*1.3|0, badgeColor:'#00FFD1' }]);
    } else {
      setProducts(prev => prev.map(p => p.id === modal.id ? {...p, ...form} : p));
    }
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    setDeleteConfirm(null);
  };

  return (
    <div style={{ animation:'fadeIn 0.4s ease' }}>
      {/* Top bar */}
      <div style={{ display:'flex', gap:12, marginBottom:20, alignItems:'center', flexWrap:'wrap' }}>
        <input
          placeholder="Search products..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex:1, minWidth:200, background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 14px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none' }}
        />
        <div style={{ display:'flex', gap:6 }}>
          {categories.map(c => (
            <button key={c} onClick={() => setCatFilter(c)} style={{
              background: catFilter===c?'rgba(0,255,209,0.15)':'transparent',
              border:`1px solid ${catFilter===c?'rgba(0,255,209,0.4)':'var(--border)'}`,
              borderRadius:'50px', padding:'6px 14px',
              color: catFilter===c?'var(--cyan)':'var(--text3)',
              fontFamily:'var(--font-body)', fontSize:'0.75rem', cursor:'pointer',
              textTransform:'capitalize', transition:'var(--t)',
            }}>{c}</button>
          ))}
        </div>
        <button onClick={() => setModal('add')} style={{
          background:'linear-gradient(135deg,var(--cyan),var(--purple))',
          border:'none', borderRadius:'var(--r-md)', padding:'9px 20px',
          color:'#04040f', fontFamily:'var(--font-display)', fontWeight:800,
          fontSize:'0.85rem', cursor:'pointer',
          boxShadow:'0 0 20px rgba(0,255,209,0.25)',
        }}>+ Add Product</button>
      </div>

      {/* Products grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16 }}>
        {sorted.map((p, i) => {
          const sc = STATUS_CONFIG[p.status];
          return (
            <div key={p.id} style={{
              background:'var(--bg3)', border:'1px solid var(--border)',
              borderRadius:'var(--r-lg)', overflow:'hidden',
              animation:`fadeUp 0.4s ease ${i*0.05}s both`,
              transition:'border-color 0.2s, box-shadow 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.15)'; e.currentTarget.style.boxShadow='var(--shadow)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.boxShadow='none'; }}
            >
              {/* Visual */}
              <div style={{
                height:110, background:'linear-gradient(135deg,var(--bg4),var(--bg2))',
                display:'flex', alignItems:'center', justifyContent:'center',
                position:'relative', fontSize:'3rem',
                borderBottom:'1px solid var(--border)',
              }}>
                {p.emoji}
                {p.badge && (
                  <span style={{ position:'absolute', top:10, left:10, background:p.badgeColor||'#00FFD1', color:'#04040f', borderRadius:6, padding:'2px 8px', fontFamily:'var(--font-display)', fontSize:'0.62rem', fontWeight:800 }}>{p.badge}</span>
                )}
                <span style={{ position:'absolute', top:10, right:10, background:sc.bg, color:sc.color, borderRadius:'50px', padding:'2px 9px', fontFamily:'var(--font-body)', fontSize:'0.65rem', fontWeight:600, border:`1px solid ${sc.color}44` }}>{sc.label}</span>
              </div>

              <div style={{ padding:'16px' }}>
                <div style={{ fontFamily:'var(--font-body)', fontSize:'0.68rem', color:'var(--text4)', marginBottom:3 }}>{p.category}</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.95rem', color:'#fff', marginBottom:8 }}>{p.name}</div>

                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginBottom:12 }}>
                  {[
                    {label:'Price', value:fmt.currency(p.price), color:'var(--cyan)'},
                    {label:'Stock', value:p.stock, color: p.stock===0?'var(--pink)':p.stock<10?'var(--gold)':'var(--green)'},
                    {label:'Sold',  value:fmt.number(p.sold), color:'var(--text2)'},
                  ].map(s => (
                    <div key={s.label} style={{ background:'rgba(255,255,255,0.04)', borderRadius:'var(--r-sm)', padding:'7px', textAlign:'center' }}>
                      <div style={{ fontFamily:'var(--font-display)', fontSize:'0.88rem', fontWeight:700, color:s.color }}>{s.value}</div>
                      <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.58rem', color:'var(--text4)' }}>{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* Revenue bar */}
                <div style={{ marginBottom:12 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', color:'var(--text4)' }}>Revenue</span>
                    <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', color:'var(--cyan)' }}>{fmt.compact(p.revenue)}</span>
                  </div>
                  <div style={{ height:4, background:'rgba(255,255,255,0.06)', borderRadius:2 }}>
                    <div style={{ height:'100%', width:`${Math.min((p.revenue/1200000)*100,100)}%`, background:'linear-gradient(90deg,var(--cyan),var(--purple))', borderRadius:2, transition:'width 1s ease' }} />
                  </div>
                </div>

                <div style={{ display:'flex', gap:8 }}>
                  <button onClick={() => setModal(p)} style={{ flex:1, background:'rgba(0,255,209,0.08)', border:'1px solid rgba(0,255,209,0.2)', borderRadius:'var(--r-sm)', padding:'7px', color:'var(--cyan)', fontFamily:'var(--font-body)', fontSize:'0.78rem', cursor:'pointer', transition:'var(--t)' }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(0,255,209,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background='rgba(0,255,209,0.08)'}
                  >✏️ Edit</button>
                  <button onClick={() => setDeleteConfirm(p.id)} style={{ background:'rgba(255,77,109,0.08)', border:'1px solid rgba(255,77,109,0.2)', borderRadius:'var(--r-sm)', padding:'7px 12px', color:'var(--pink)', fontFamily:'var(--font-body)', fontSize:'0.78rem', cursor:'pointer', transition:'var(--t)' }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(255,77,109,0.15)'}
                    onMouseLeave={e => e.currentTarget.style.background='rgba(255,77,109,0.08)'}
                  >🗑️</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      {modal && <ProductModal product={modal==='add'?null:modal} onSave={handleSave} onClose={() => setModal(null)} />}

      {deleteConfirm && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', zIndex:500, display:'flex', alignItems:'center', justifyContent:'center' }} onClick={() => setDeleteConfirm(null)}>
          <div style={{ background:'var(--bg3)', border:'1px solid rgba(255,77,109,0.3)', borderRadius:'var(--r-lg)', padding:28, maxWidth:380, width:'100%', animation:'scaleIn 0.3s ease', textAlign:'center' }} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize:'2.5rem', marginBottom:12 }}>🗑️</div>
            <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'1.1rem', color:'#fff', marginBottom:8 }}>Delete Product?</h3>
            <p style={{ fontFamily:'var(--font-body)', fontSize:'0.83rem', color:'var(--text3)', marginBottom:20 }}>This action cannot be undone. The product will be permanently removed.</p>
            <div style={{ display:'flex', gap:10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex:1, background:'transparent', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'10px', color:'var(--text2)', fontFamily:'var(--font-body)', fontSize:'0.85rem', cursor:'pointer' }}>Cancel</button>
              <button onClick={() => deleteProduct(deleteConfirm)} style={{ flex:1, background:'var(--pink)', border:'none', borderRadius:'var(--r-md)', padding:'10px', color:'#fff', fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.85rem', cursor:'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
