import { useState } from 'react';
import { NOTIFICATIONS } from '../data/mockData.js';

const NAV = [
  { id:'dashboard', label:'Dashboard',  icon:'⬡', section:null },
  { id:'analytics', label:'Analytics',  icon:'📊', section:null },
  { id:'orders',    label:'Orders',     icon:'📦', section:null, badge:12 },
  { id:'products',  label:'Products',   icon:'🏷️', section:null },
  { id:'customers', label:'Customers',  icon:'👥', section:null },
  { id:'inventory', label:'Inventory',  icon:'📋', section:'Management' },
  { id:'settings',  label:'Settings',   icon:'⚙️', section:'System' },
];

const unread = NOTIFICATIONS.filter(n => !n.read).length;

export default function Sidebar({ active, onNav, collapsed, onToggle }) {
  return (
    <aside style={{
      width: collapsed ? 72 : 'var(--sidebar-w)',
      minHeight: '100vh',
      background: 'var(--bg2)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1)',
      overflow: 'hidden',
      flexShrink: 0,
      position: 'fixed',
      top: 0, left: 0, bottom: 0,
      zIndex: 100,
    }}>
      {/* Logo */}
      <div style={{
        height: 'var(--header-h)',
        display: 'flex',
        alignItems: 'center',
        padding: collapsed ? '0 20px' : '0 24px',
        borderBottom: '1px solid var(--border)',
        gap: 12,
        flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: 9,
          background: 'linear-gradient(135deg,#00FFD1,#7C3AED)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, flexShrink: 0,
          boxShadow: '0 0 16px rgba(0,255,209,0.3)',
        }}>⚡</div>
        {!collapsed && (
          <div style={{ animation: 'fadeIn 0.2s ease' }}>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900, fontSize: '1rem',
              color: '#fff', letterSpacing: '-0.02em',
            }}>NEXUS<span style={{color:'#00FFD1'}}>TECH</span></div>
            <div style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.62rem',
              color: 'var(--text3)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}>Admin Panel</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '16px 12px', overflowY: 'auto' }}>
        {NAV.map((item, i) => {
          const prev = NAV[i - 1];
          const showSection = item.section && item.section !== prev?.section;
          const isActive = active === item.id;
          return (
            <div key={item.id}>
              {showSection && !collapsed && (
                <div style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.62rem',
                  fontWeight: 600,
                  color: 'var(--text4)',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  padding: '16px 12px 6px',
                }}>{item.section}</div>
              )}
              <button
                onClick={() => onNav(item.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: collapsed ? '10px 14px' : '10px 12px',
                  borderRadius: 'var(--r-md)',
                  border: 'none',
                  background: isActive
                    ? 'linear-gradient(135deg,rgba(0,255,209,0.15),rgba(124,58,237,0.1))'
                    : 'transparent',
                  borderLeft: isActive ? '2px solid var(--cyan)' : '2px solid transparent',
                  color: isActive ? '#fff' : 'var(--text3)',
                  cursor: 'pointer',
                  transition: 'var(--t)',
                  marginBottom: 2,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  position: 'relative',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                title={collapsed ? item.label : ''}
              >
                <span style={{ fontSize: '1.05rem', flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && (
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.88rem',
                    fontWeight: isActive ? 600 : 400,
                    flex: 1,
                    textAlign: 'left',
                    animation: 'fadeIn 0.2s ease',
                  }}>{item.label}</span>
                )}
                {!collapsed && item.badge && (
                  <span style={{
                    background: 'var(--pink)',
                    color: '#fff',
                    borderRadius: '50px',
                    padding: '1px 7px',
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)',
                  }}>{item.badge}</span>
                )}
                {collapsed && item.badge && (
                  <span style={{
                    position: 'absolute',
                    top: 6, right: 6,
                    background: 'var(--pink)',
                    borderRadius: '50%',
                    width: 8, height: 8,
                  }} />
                )}
              </button>
            </div>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div style={{
        padding: '12px',
        borderTop: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        <button
          onClick={onToggle}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'space-between',
            gap: 10,
            padding: '9px 12px',
            borderRadius: 'var(--r-md)',
            border: '1px solid var(--border)',
            background: 'rgba(255,255,255,0.03)',
            color: 'var(--text3)',
            cursor: 'pointer',
            fontSize: '0.82rem',
            fontFamily: 'var(--font-body)',
            transition: 'var(--t)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,255,209,0.3)'; e.currentTarget.style.color = 'var(--cyan)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text3)'; }}
        >
          {!collapsed && <span>Collapse</span>}
          <span style={{ transform: collapsed ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.3s' }}>◀</span>
        </button>
      </div>
    </aside>
  );
}
