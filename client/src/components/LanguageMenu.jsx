import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { sound } from '../utils/sound.js';
import { LANGS, useI18n } from '../utils/i18n.jsx';
import { useUI } from './UIProvider.jsx';

// Language switcher (English, Somali, Amharic, Arabic, French, Tigrinya)
export function LanguageMenu({ variant = 'icon' }) {
  const { lang, setLang, t } = useI18n();
  const ui = useUI();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  function pick(code) {
    setOpen(false);
    if (code === lang) return;
    setLang(code);
    sound.play('lang');
    document.body.classList.remove('lang-switch');
    void document.body.offsetWidth; // restart the flash animation
    document.body.classList.add('lang-switch');
    setTimeout(() => document.body.classList.remove('lang-switch'), 700);
  }

  // toast in the newly selected language
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const l = LANGS.find((x) => x.code === lang);
    ui && ui.toast(l.native, 'info', t('Language changed'));
  }, [lang]);

  return (
    <div className="popover-wrap lang-menu" ref={ref}>
      <button
        className={`lang-btn ${variant === 'pill' ? 'is-pill' : ''} ${open ? 'is-open' : ''}`}
        onClick={() => { sound.play(open ? 'close' : 'pop'); setOpen(!open); }}
        title={t('Language')}
      >
        <Icon name="globe" size={17} className="lang-globe" />
        <b>{lang.toUpperCase()}</b>
        {variant === 'pill' && <span>{LANGS.find((l) => l.code === lang).native}</span>}
        <Icon name="chevronDown" size={13} className="chev" />
      </button>
      {open && (
        <div className="popover popover-right lang-pop">
          <div className="pop-head"><b>{t('Language')}</b><Icon name="globe" size={15} className="muted" /></div>
          {LANGS.map((l, i) => (
            <button
              key={l.code}
              className={`lang-item ${l.code === lang ? 'is-active' : ''}`}
              style={{ animationDelay: i * 35 + 'ms' }}
              onClick={() => pick(l.code)}
              dir={l.dir}
            >
              <span className="lang-code">{l.code.toUpperCase()}</span>
              <span className="lang-names"><b>{l.native}</b><small>{l.name}</small></span>
              {l.code === lang && <Icon name="check" size={16} className="lang-check" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
