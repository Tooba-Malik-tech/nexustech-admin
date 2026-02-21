import { useState } from 'react';
import { NOTIFICATIONS } from '../data/mockData.js';

const unread = NOTIFICATIONS.filter(n => !n.read).length;

const TYPE_ICON = { order:'📦', alert:'⚠️', user:'👤', revenue:'💰' };

export default function Header({ page, sidebarCollapsed }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const titles = {
    dashboard:'Dashboard Overview', analytics:'Analytics & Reports',
    orders:'Order Management', products:'Product Catalog',
    customers:'Customer Management', inventory:'Inventory Control',
    settings:'System Settings',
  };

  return (
    <header style={{
      height: 'var(--header-h)',
      background: 'rgba(7,7,17,0.92)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 90,
      gap: 16,
    }}>
      {/* Title */}
      <div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.15rem',
          color: '#fff',
          letterSpacing: '-0.02em',
        }}>{titles[page] || 'Dashboard'}</h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.72rem',
          color: 'var(--text3)',
          marginTop: 1,
        }}>
          {new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}
        </p>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Search */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--r-md)',
          padding: '7px 14px',
          width: 220,
        }}>
          <span style={{ fontSize: '0.85rem', opacity: 0.4 }}>🔍</span>
          <input
            placeholder="Search anything..."
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: '#fff',
              fontFamily: 'var(--font-body)',
              fontSize: '0.82rem',
              width: '100%',
            }}
          />
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            color: 'var(--text4)',
            background: 'rgba(255,255,255,0.06)',
            padding: '2px 6px',
            borderRadius: 4,
          }}>⌘K</span>
        </div>

        {/* Live indicator */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(16,185,129,0.08)',
          border: '1px solid rgba(16,185,129,0.2)',
          borderRadius: 'var(--r-md)',
          padding: '6px 12px',
        }}>
          <span style={{ width:7, height:7, borderRadius:'50%', background:'#10B981', display:'block', animation:'pulse 2s infinite' }} />
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem', color:'#10B981', fontWeight:600 }}>LIVE</span>
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => { setNotifOpen(v => !v); setProfileOpen(false); }}
            style={{
              width: 38, height: 38,
              borderRadius: 'var(--r-md)',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--border)',
              color: 'var(--text2)',
              fontSize: '1rem',
              position: 'relative',
              transition: 'var(--t)',
              cursor: 'pointer',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,255,209,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}
          >
            🔔
            {unread > 0 && (
              <span style={{
                position:'absolute', top:-4, right:-4,
                background:'var(--pink)', color:'#fff',
                borderRadius:'50%', width:16, height:16,
                fontSize:'0.6rem', fontWeight:800,
                display:'flex', alignItems:'center', justifyContent:'center',
                fontFamily:'var(--font-display)',
              }}>{unread}</span>
            )}
          </button>

          {notifOpen && (
            <div style={{
              position:'absolute', top:'calc(100% + 10px)', right:0,
              width:340,
              background:'var(--bg3)',
              border:'1px solid var(--border2)',
              borderRadius:'var(--r-lg)',
              boxShadow:'var(--shadow-lg)',
              animation:'scaleIn 0.2s ease',
              zIndex:200,
              overflow:'hidden',
            }}>
              <div style={{ padding:'16px 18px 12px', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.9rem' }}>Notifications</span>
                <span style={{ background:'var(--pink)', color:'#fff', borderRadius:'50px', padding:'1px 8px', fontSize:'0.65rem', fontWeight:700 }}>{unread} new</span>
              </div>
              {NOTIFICATIONS.map(n => (
                <div key={n.id} style={{
                  padding:'12px 18px',
                  borderBottom:'1px solid rgba(255,255,255,0.04)',
                  background: n.read ? 'transparent' : 'rgba(0,255,209,0.03)',
                  display:'flex', gap:12, alignItems:'flex-start',
                  cursor:'pointer', transition:'background 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background=n.read?'transparent':'rgba(0,255,209,0.03)'}
                >
                  <span style={{ fontSize:'1rem', flexShrink:0 }}>{TYPE_ICON[n.type]}</span>
                  <div style={{ flex:1, minWidth:0 }}>
                    <p style={{ fontFamily:'var(--font-body)', fontSize:'0.8rem', color: n.read?'var(--text3)':'var(--text2)', lineHeight:1.4 }}>{n.msg}</p>
                    <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)', marginTop:3 }}>{n.time}</p>
                  </div>
                  {!n.read && <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--cyan)', flexShrink:0, marginTop:4 }} />}
                </div>
              ))}
              <div style={{ padding:'10px 18px', textAlign:'center' }}>
                <span style={{ fontFamily:'var(--font-body)', fontSize:'0.78rem', color:'var(--cyan)', cursor:'pointer' }}>View all notifications →</span>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div style={{ position:'relative' }}>
          <button
            onClick={() => { setProfileOpen(v => !v); setNotifOpen(false); }}
            style={{
              display:'flex', alignItems:'center', gap:10,
              background:'rgba(255,255,255,0.05)',
              border:'1px solid var(--border)',
              borderRadius:'var(--r-md)',
              padding:'6px 12px 6px 6px',
              cursor:'pointer', transition:'var(--t)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(0,255,209,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; }}
          >
            <div style={{
              width:28, height:28, borderRadius:8,
              background:'linear-gradient(135deg,#00FFD1,#7C3AED)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:13,
            }}>👨‍💼</div>
            <div style={{ textAlign:'left' }}>
              <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.78rem', color:'#fff' }}>Admin</div>
              <div style={{ fontFamily:'var(--font-mono)', fontSize:'0.6rem', color:'var(--text4)' }}>Super Admin</div>
            </div>
            <span style={{ color:'var(--text3)', fontSize:'0.7rem' }}>▾</span>
          </button>

          {profileOpen && (
            <div style={{
              position:'absolute', top:'calc(100% + 10px)', right:0,
              width:200,
              background:'var(--bg3)',
              border:'1px solid var(--border2)',
              borderRadius:'var(--r-lg)',
              boxShadow:'var(--shadow-lg)',
              animation:'scaleIn 0.2s ease',
              zIndex:200,
              overflow:'hidden',
              padding:'8px',
            }}>
              {['👤  Profile','🔐  Security','🎨  Appearance','📊  My Reports','—','🚪  Sign Out'].map(item => (
                <button key={item} style={{
                  width:'100%', display:'block',
                  padding: item==='—'?'0':'8px 12px',
                  background:'transparent',
                  border: item==='—'?'none':'none',
                  borderBottom: item==='—'?'1px solid var(--border)':'none',
                  color: item.includes('Sign Out')?'var(--pink)':'var(--text2)',
                  fontFamily:'var(--font-body)',
                  fontSize:'0.82rem',
                  textAlign:'left',
                  cursor: item==='—'?'default':'pointer',
                  borderRadius:'var(--r-sm)',
                  transition:'background 0.15s',
                  marginBottom: item==='—'?4:0,
                  height: item==='—'?'auto':'auto',
                }}
                  onMouseEnter={e => { if(item!=='—') e.currentTarget.style.background='rgba(255,255,255,0.05)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='transparent'; }}
                >{item==='—'?'':item}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
