import React, { useEffect, useState } from 'react';
import { Icon } from './Icon.jsx';
import { sound } from '../utils/sound.js';

// Glass modal with blur backdrop, spring-in and animated close.
export function Modal({ open, onClose, title, subtitle, icon, children, footer, width = 620 }) {
  const [render, setRender] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) { setRender(true); setClosing(false); sound.play('open'); }
    else if (render) {
      setClosing(true);
      const t = setTimeout(() => { setRender(false); setClosing(false); }, 260);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function close() { sound.play('close'); onClose && onClose(); }

  if (!render) return null;
  return (
    <div className={`modal-backdrop ${closing ? 'is-closing' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="modal" style={{ maxWidth: width }}>
        <div className="modal-head">
          {icon && <div className="modal-icon"><Icon name={icon} size={20} /></div>}
          <div className="modal-titles">
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-btn" onClick={close} aria-label="Close"><Icon name="x" size={18} /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
