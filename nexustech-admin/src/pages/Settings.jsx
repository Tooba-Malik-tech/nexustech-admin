import { useState } from 'react';
import { useLocalStorage } from '../hooks/index.js';

function Section({ title, icon, children }) {
  return (
    <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--r-lg)', overflow:'hidden', marginBottom:16 }}>
      <div style={{ padding:'16px 22px', borderBottom:'1px solid var(--border)', display:'flex', alignItems:'center', gap:10 }}>
        <span style={{ fontSize:'1.1rem' }}>{icon}</span>
        <h3 style={{ fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.95rem', color:'#fff' }}>{title}</h3>
      </div>
      <div style={{ padding:'20px 22px', display:'flex', flexDirection:'column', gap:18 }}>{children}</div>
    </div>
  );
}

function Toggle({ label, desc, value, onChange }) {
  return (
    <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
      <div>
        <div style={{ fontFamily:'var(--font-body)', fontSize:'0.85rem', color:'var(--text1)', fontWeight:500 }}>{label}</div>
        {desc && <div style={{ fontFamily:'var(--font-body)', fontSize:'0.72rem', color:'var(--text3)', marginTop:2 }}>{desc}</div>}
      </div>
      <button onClick={() => onChange(!value)} style={{
        width:44, height:24, borderRadius:12,
        background: value ? 'var(--cyan)' : 'rgba(255,255,255,0.1)',
        border:'none', cursor:'pointer', position:'relative', transition:'background 0.25s',
      }}>
        <div style={{
          width:18, height:18, borderRadius:'50%', background:'#fff',
          position:'absolute', top:3, transition:'left 0.25s',
          left: value ? 23 : 3,
          boxShadow:'0 1px 4px rgba(0,0,0,0.3)',
        }}/>
      </button>
    </div>
  );
}

function Field({ label, type='text', value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ fontFamily:'var(--font-body)', fontSize:'0.75rem', color:'var(--text3)', display:'block', marginBottom:6 }}>{label}</label>
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width:'100%', background:'rgba(255,255,255,0.05)', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'9px 13px', color:'#fff', fontFamily:'var(--font-body)', fontSize:'0.83rem', outline:'none', transition:'border-color 0.2s' }}
        onFocus={e => e.target.style.borderColor='rgba(0,255,209,0.5)'}
        onBlur={e => e.target.style.borderColor='var(--border)'}
      />
    </div>
  );
}

export default function Settings() {
  const [notifs, setNotifs] = useLocalStorage('admin_notifs', { orders:true, inventory:true, customers:false, revenue:true });
  const [profile, setProfile] = useLocalStorage('admin_profile', { name:'Admin User', email:'admin@nexustech.io', role:'Super Admin' });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div style={{ animation:'fadeIn 0.4s ease', maxWidth:720 }}>
      <Section title="Profile Settings" icon="👤">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <Field label="Display Name" value={profile.name} onChange={v => setProfile(p=>({...p,name:v}))} placeholder="Your name" />
          <Field label="Email Address" type="email" value={profile.email} onChange={v => setProfile(p=>({...p,email:v}))} placeholder="admin@nexustech.io" />
          <Field label="Role" value={profile.role} onChange={v => setProfile(p=>({...p,role:v}))} placeholder="Super Admin" />
          <Field label="New Password" type="password" value="" onChange={() => {}} placeholder="Leave blank to keep current" />
        </div>
      </Section>

      <Section title="Notifications" icon="🔔">
        <Toggle label="New Order Alerts"     desc="Get notified when new orders come in"      value={notifs.orders}    onChange={v => setNotifs(n=>({...n,orders:v}))} />
        <Toggle label="Inventory Warnings"   desc="Alert when stock falls below threshold"    value={notifs.inventory} onChange={v => setNotifs(n=>({...n,inventory:v}))} />
        <Toggle label="New Customer Signups" desc="Notify on new customer registrations"      value={notifs.customers} onChange={v => setNotifs(n=>({...n,customers:v}))} />
        <Toggle label="Revenue Milestones"   desc="Celebrate when daily targets are exceeded" value={notifs.revenue}   onChange={v => setNotifs(n=>({...n,revenue:v}))} />
      </Section>

      <Section title="Store Settings" icon="🏪">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
          <Field label="Store Name" value="NexusTech Store" onChange={() => {}} />
          <Field label="Currency" value="USD ($)" onChange={() => {}} />
          <Field label="Tax Rate (%)" type="number" value="8.5" onChange={() => {}} />
          <Field label="Free Shipping Threshold ($)" type="number" value="99" onChange={() => {}} />
        </div>
      </Section>

      <Section title="Danger Zone" icon="⚠️">
        <div style={{ background:'rgba(255,77,109,0.05)', border:'1px solid rgba(255,77,109,0.2)', borderRadius:'var(--r-md)', padding:16 }}>
          <p style={{ fontFamily:'var(--font-body)', fontSize:'0.82rem', color:'var(--text2)', marginBottom:12 }}>
            Destructive actions cannot be undone. Please proceed with caution.
          </p>
          <div style={{ display:'flex', gap:10 }}>
            <button style={{ background:'transparent', border:'1px solid rgba(255,77,109,0.4)', borderRadius:'var(--r-sm)', padding:'7px 16px', color:'#FF4D6D', fontFamily:'var(--font-body)', fontSize:'0.78rem', cursor:'pointer' }}>Clear Cache</button>
            <button style={{ background:'rgba(255,77,109,0.1)', border:'1px solid rgba(255,77,109,0.4)', borderRadius:'var(--r-sm)', padding:'7px 16px', color:'#FF4D6D', fontFamily:'var(--font-body)', fontSize:'0.78rem', cursor:'pointer' }}>Reset Analytics Data</button>
          </div>
        </div>
      </Section>

      <div style={{ display:'flex', justifyContent:'flex-end', gap:10, marginTop:8 }}>
        <button style={{ background:'transparent', border:'1px solid var(--border)', borderRadius:'var(--r-md)', padding:'10px 22px', color:'var(--text2)', fontFamily:'var(--font-body)', fontSize:'0.85rem', cursor:'pointer' }}>Discard</button>
        <button onClick={save} style={{
          background: saved ? '#10B981' : 'linear-gradient(135deg,var(--cyan),var(--purple))',
          border:'none', borderRadius:'var(--r-md)', padding:'10px 28px',
          color: saved ? '#fff' : '#04040f',
          fontFamily:'var(--font-display)', fontWeight:800, fontSize:'0.85rem', cursor:'pointer',
          transition:'all 0.3s', boxShadow:'0 0 20px rgba(0,255,209,0.2)',
        }}>
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}
