import { useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Orders from './pages/Orders.jsx';
import Products from './pages/Products.jsx';
import Customers from './pages/Customers.jsx';
import Analytics from './pages/Analytics.jsx';
import Inventory from './pages/Inventory.jsx';
import Settings from './pages/Settings.jsx';

const PAGES = { dashboard:Dashboard, analytics:Analytics, orders:Orders, products:Products, customers:Customers, inventory:Inventory, settings:Settings };

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const PageComponent = PAGES[page] || Dashboard;
  const sideW = collapsed ? 72 : 260;

  return (
    <div style={{ display:'flex', minHeight:'100vh', background:'var(--bg)' }}>
      <Sidebar active={page} onNav={setPage} collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />

      {/* Main content area */}
      <div style={{
        flex: 1,
        marginLeft: sideW,
        transition: 'margin-left 0.3s cubic-bezier(0.4,0,0.2,1)',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}>
        <Header page={page} sidebarCollapsed={collapsed} />

        <main style={{
          flex: 1,
          padding: '24px 28px',
          overflow: 'auto',
        }}>
          <PageComponent onNavigate={setPage} />
        </main>

        {/* Footer */}
        <footer style={{
          padding: '12px 28px',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)' }}>
            ⚡ NexusTech Admin v1.0.0
          </span>
          <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem', color:'var(--text4)' }}>
            All systems operational · Last sync: just now
          </span>
        </footer>
      </div>
    </div>
  );
}
