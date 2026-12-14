import React, { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar.jsx';
import { Topbar } from './components/Topbar.jsx';
import { PageLoader } from './components/PageLoader.jsx';
import { useUI } from './components/UIProvider.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { CrudPage } from './pages/CrudPage.jsx';
import { ComingSoon } from './pages/ComingSoon.jsx';
import { Login } from './pages/Login.jsx';
import { RESOURCES } from './config/resources.js';
import { findMenuItem } from './config/menu.js';
import { api } from './utils/api.js';
import { sound } from './utils/sound.js';
import { useT } from './utils/i18n.jsx';

const PAGE_LOADING_MS = 2000; // every page shows the loader for 2 seconds

function readRoute() {
  const r = window.location.hash.replace(/^#\/?/, '');
  return findMenuItem(r) ? r : 'dashboard';
}

export default function App() {
  const ui = useUI();
  const t = useT();
  const [user, setUser] = useState(() => {
    try { return localStorage.getItem('ams_token') ? { name: 'Admin' } : null; } catch (e) { return null; }
  });
  const [route, setRoute] = useState(readRoute);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    const t = setTimeout(() => { setLoading(false); setDemo(api.isDemo()); }, PAGE_LOADING_MS);
    return () => clearTimeout(t);
  }, [route, user]);

  function navigate(key) {
    if (key === route) return;
    sound.play('click');
    window.location.hash = '/' + key;
    setRoute(key);
  }

  async function logout() {
    const ok = await ui.confirm({ title: t('Sign out?'), message: t('You will need to sign in again to continue.'), confirmText: t('Sign out') });
    if (!ok) return;
    try { localStorage.removeItem('ams_token'); } catch (e) {}
    setUser(null);
    ui.toast(t('You have been signed out'), 'info', t('Goodbye'));
  }

  if (!user) return <Login onLogin={(u) => setUser(u)} />;

  const item = findMenuItem(route) || { key: 'dashboard', label: 'Dashboard', icon: 'dashboard' };
  let page;
  if (route === 'dashboard') page = <Dashboard onNavigate={navigate} />;
  else if (RESOURCES[route]) page = <CrudPage key={route} resource={route} />;
  else page = <ComingSoon item={item} onNavigate={navigate} />;

  return (
    <div className={`app ${collapsed ? 'sb-collapsed' : ''}`}>
      <div className="bg-blobs"><i /><i /><i /></div>
      <Sidebar route={route} onNavigate={navigate} collapsed={collapsed} mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <main className="main">
        <Topbar
          title={item.label}
          group={item.group}
          collapsed={collapsed}
          onToggleSidebar={() => { sound.play('pop'); setCollapsed(!collapsed); }}
          onOpenMobile={() => setMobileOpen(true)}
          user={user}
          onLogout={logout}
          onNavigate={navigate}
          demo={demo}
        />
        <div className="content">
          {loading
            ? <PageLoader key={'l-' + route} icon={item.icon} label={item.label} duration={PAGE_LOADING_MS} />
            : <div key={'p-' + route} className="page-enter">{page}</div>}
        </div>
      </main>
    </div>
  );
}
