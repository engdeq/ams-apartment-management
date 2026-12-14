import React, { useEffect, useState } from 'react';
import { Icon } from './Icon.jsx';
import { MENU } from '../config/menu.js';
import { sound } from '../utils/sound.js';
import { useT } from '../utils/i18n.jsx';

const groupOf = (route) => (MENU.find((m) => m.items && m.items.some((i) => i.key === route)) || {}).group || null;

// Accordion sidebar: only one group is open at a time.
// Opening a group closes the previous one with a smooth animation.
export function Sidebar({ route, onNavigate, collapsed, mobileOpen, onCloseMobile }) {
  const t = useT();
  const [openGroup, setOpenGroup] = useState(() => groupOf(route));

  // when you navigate to a page in another group, that group opens (and the old one closes)
  useEffect(() => {
    const g = groupOf(route);
    if (g) setOpenGroup(g);
  }, [route]);

  function toggle(g) {
    if (openGroup === g) { sound.play('collapse'); setOpenGroup(null); }
    else { sound.play('expand'); setOpenGroup(g); }
  }
  function go(key) { onNavigate(key); onCloseMobile && onCloseMobile(); }

  return (
    <>
      <div className={`sidebar-scrim ${mobileOpen ? 'is-on' : ''}`} onClick={onCloseMobile} />
      <aside className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'is-mobile-open' : ''}`}>
        <div className="brand">
          <div className="brand-logo"><Icon name="building" size={20} /></div>
          <div className="brand-text">
            <b>AMS</b>
            <span>{t('Apartment Management')}</span>
          </div>
        </div>

        <nav className="nav">
          {MENU.map((m, gi) => {
            if (!m.items) {
              return (
                <button key={m.key} className={`nav-top ${route === m.key ? 'is-active' : ''}`} onClick={() => go(m.key)} data-tip={t(m.label)}>
                  <span className="nav-tile"><Icon name={m.icon} size={18} /></span>
                  <span className="nav-label">{t(m.label)}</span>
                </button>
              );
            }
            const isOpen = openGroup === m.group || collapsed;
            const groupActive = m.items.some((i) => i.key === route);
            return (
              <div
                key={m.group}
                className={`nav-group ${isOpen ? 'is-open' : ''} ${groupActive ? 'has-active' : ''}`}
                style={{ animationDelay: gi * 45 + 'ms' }}
              >
                <button className="nav-group-head" onClick={() => toggle(m.group)} aria-expanded={isOpen} data-tip={t(m.group)}>
                  <span className="nav-tile"><Icon name={m.icon} size={17} /></span>
                  <span className="nav-label">{t(m.group)}</span>
                  <span className="nav-count">{m.items.length}</span>
                  <Icon name="chevronDown" size={15} className="chev" />
                </button>
                <div className="nav-group-body">
                  <div className="nav-group-inner">
                    {m.items.map((it, i) => (
                      <button
                        key={it.key}
                        className={`nav-item ${route === it.key ? 'is-active' : ''}`}
                        style={{ transitionDelay: isOpen ? 60 + i * 35 + 'ms' : '0ms' }}
                        onClick={() => go(it.key)}
                        data-tip={t(it.label)}
                      >
                        <Icon name={it.icon} size={16} />
                        <span>{t(it.label)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        <div className="sidebar-foot">
          <div className="upgrade">
            <Icon name="sparkles" size={18} />
            <div><b>AMS Pro 2027</b><span>{t('Smart rent reminders via SMS')}</span></div>
          </div>
        </div>
      </aside>
    </>
  );
}
