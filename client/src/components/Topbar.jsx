import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { sound } from '../utils/sound.js';
import { initials } from '../utils/format.js';
import { useI18n } from '../utils/i18n.jsx';
import { LanguageMenu } from './LanguageMenu.jsx';

export function Popover({ trigger, children, align = 'right', className = '' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  return (
    <div className="popover-wrap" ref={ref}>
      <div onClick={() => { sound.play(open ? 'close' : 'pop'); setOpen(!open); }}>{trigger(open)}</div>
      {open && <div className={`popover popover-${align} ${className}`} onClick={() => setOpen(false)}>{children}</div>}
    </div>
  );
}

const NOTES = [
  { icon: 'cash', title: 'Payment received', text: 'Abdi Mohamed · ETB 18,000', time: '2m' },
  { icon: 'wrench', title: 'New maintenance', text: 'C-501 · Urgent', time: '1h' },
  { icon: 'calendar', title: 'Booking request', text: 'Mahlet Girma · A-204', time: '3h' },
];

export function Topbar({ title, group, collapsed, onToggleSidebar, onOpenMobile, user, onLogout, onNavigate, demo }) {
  const { t } = useI18n();
  const [muted, setMuted] = useState(sound.isMuted());

  function toggleMute() {
    const v = !muted;
    sound.setMuted(v);
    setMuted(v);
    if (!v) sound.play('pop');
  }

  return (
    <header className="topbar">
      <button className="icon-btn hide-mobile" onClick={onToggleSidebar}>
        <Icon name={collapsed ? 'chevronRight' : 'menu'} size={18} className="flip-rtl" />
      </button>
      <button className="icon-btn show-mobile" onClick={onOpenMobile}><Icon name="menu" size={18} /></button>

      <div className="crumbs">
        <span className="muted">{t(group || 'Home')}</span>
        <Icon name="chevronRight" size={14} className="muted flip-rtl" />
        <b key={title}>{t(title)}</b>
      </div>

      <div className="topbar-search hide-mobile">
        <Icon name="search" size={16} />
        <input placeholder={t('Search anything…')} />
        <kbd>⌘K</kbd>
      </div>

      <div className="topbar-right">
        {demo && <span className="demo-pill"><i />{t('Demo mode')}</span>}

        <LanguageMenu />

        <button className={`icon-btn ${muted ? '' : 'is-on'}`} onClick={toggleMute} title={muted ? t('Sounds off') : t('Sounds on')}>
          <Icon name={muted ? 'volumeX' : 'volume'} size={18} />
        </button>

        <Popover trigger={() => (
          <button className="icon-btn bell"><Icon name="bell" size={18} /><span className="badge-dot">3</span></button>
        )}>
          <div className="pop-head"><b>{t('Notifications')}</b><span className="muted">{t('{n} new', { n: 3 })}</span></div>
          {NOTES.map((n, i) => (
            <div key={i} className="pop-note" style={{ animationDelay: i * 50 + 'ms' }}>
              <div className="pop-note-ic"><Icon name={n.icon} size={16} /></div>
              <div><b>{t(n.title)}</b><span>{n.text}</span></div>
              <small>{n.time}</small>
            </div>
          ))}
        </Popover>

        <Popover trigger={(open) => (
          <button className={`user-chip ${open ? 'is-open' : ''}`}>
            <span className="avatar">{initials(user?.name || 'Admin')}</span>
            <span className="hide-mobile user-chip-text"><b>{user?.name || 'Admin'}</b><small>{t('Administrator')}</small></span>
            <Icon name="chevronDown" size={14} className="chev" />
          </button>
        )}>
          <button className="pop-item" onClick={() => onNavigate('staff')}><Icon name="user" size={16} />{t('My profile')}</button>
          <button className="pop-item" onClick={() => onNavigate('settings')}><Icon name="settings" size={16} />{t('Settings')}</button>
          <button className="pop-item" onClick={() => onNavigate('roles')}><Icon name="key" size={16} />{t('Roles & Permissions')}</button>
          <div className="pop-sep" />
          <button className="pop-item danger" onClick={onLogout}><Icon name="logout" size={16} />{t('Sign out')}</button>
        </Popover>
      </div>
    </header>
  );
}
