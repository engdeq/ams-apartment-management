import React, { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { sound } from '../utils/sound.js';
import { useT } from '../utils/i18n.jsx';

// Animated dropdown with search, keyboard support and check marks.
// options: array of strings or { value, label, icon }
export function Select({ label, value, onChange, options = [], placeholder, error, required, searchable = true, compact = false, icon }) {
  const t = useT();
  if (!placeholder) placeholder = t('Select…');
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [hi, setHi] = useState(0);
  const ref = useRef(null);
  const opts = options.map((o) => (typeof o === 'string' || typeof o === 'number' ? { value: String(o), label: String(o) } : o));
  const filtered = q ? opts.filter((o) => o.label.toLowerCase().includes(q.toLowerCase())) : opts;
  const current = opts.find((o) => o.value === value);

  useEffect(() => {
    function onDoc(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => { if (!open) setQ(''); setHi(0); }, [open]);

  function toggle() { sound.play(open ? 'close' : 'pop'); setOpen(!open); }
  function pick(o) { sound.play('click'); onChange && onChange(o.value); setOpen(false); }

  function onKey(e) {
    if (e.key === 'Escape') setOpen(false);
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); setHi((h) => Math.min(h + 1, filtered.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(h - 1, 0)); }
    if (e.key === 'Enter' && open && filtered[hi]) { e.preventDefault(); pick(filtered[hi]); }
  }

  return (
    <div className={`select ${open ? 'is-open' : ''} ${error ? 'is-error' : ''} ${compact ? 'is-compact' : ''}`} ref={ref} onKeyDown={onKey}>
      <button type="button" className="select-trigger" onClick={toggle}>
        {icon && <Icon name={icon} size={16} className="select-lead" />}
        <span className="select-text">
          {label && !compact && <small>{label}{required && <b className="req">*</b>}</small>}
          <span className={current ? '' : 'muted'}>{current ? current.label : (compact && label) || placeholder}</span>
        </span>
        <Icon name="chevronDown" size={16} className="select-chevron" />
      </button>
      {open && (
        <div className="select-menu">
          {searchable && opts.length > 5 && (
            <div className="select-search">
              <Icon name="search" size={15} />
              <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setHi(0); }} placeholder={t('Search…')} />
            </div>
          )}
          <div className="select-list">
            {filtered.length === 0 && <div className="select-empty">{t('No results')}</div>}
            {filtered.map((o, i) => (
              <button
                type="button"
                key={o.value}
                className={`select-option ${o.value === value ? 'is-selected' : ''} ${i === hi ? 'is-hi' : ''}`}
                style={{ animationDelay: i * 22 + 'ms' }}
                onMouseEnter={() => setHi(i)}
                onClick={() => pick(o)}
              >
                {o.icon && <Icon name={o.icon} size={15} />}
                <span>{o.label}</span>
                {o.value === value && <Icon name="check" size={15} className="select-check" />}
              </button>
            ))}
          </div>
        </div>
      )}
      {error && <small className="field-error"><Icon name="alert" size={13} /> {error}</small>}
    </div>
  );
}
