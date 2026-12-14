import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { Icon } from './Icon.jsx';
import { Button } from './Button.jsx';
import { sound } from '../utils/sound.js';
import { useT } from '../utils/i18n.jsx';

// Global UI: toasts + animated success / error / warning / confirm dialogs.
// Usage: const ui = useUI(); ui.success('Saved', 'Tenant added'); await ui.confirm({...})
const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

function ResultIcon({ type }) {
  if (type === 'success') {
    return (
      <svg className="r-svg" viewBox="0 0 80 80">
        <circle className="r-circle" cx="40" cy="40" r="34" />
        <path className="r-path" d="M25 41 l10 10 l21 -22" />
      </svg>
    );
  }
  if (type === 'error') {
    return (
      <svg className="r-svg" viewBox="0 0 80 80">
        <circle className="r-circle" cx="40" cy="40" r="34" />
        <path className="r-path" d="M28 28 L52 52" />
        <path className="r-path r-path-2" d="M52 28 L28 52" />
      </svg>
    );
  }
  return (
    <svg className="r-svg" viewBox="0 0 80 80">
      <circle className="r-circle" cx="40" cy="40" r="34" />
      <path className="r-path" d="M40 24 L40 44" />
      <path className="r-path r-path-2" d="M40 54 L40 55" />
    </svg>
  );
}

function ResultDialog({ dlg, onDone }) {
  const t = useT();
  const [closing, setClosing] = useState(false);
  function finish(val) {
    sound.play('close');
    setClosing(true);
    setTimeout(() => onDone(val), 240);
  }
  const type = dlg.type;
  return (
    <div className={`modal-backdrop ${closing ? 'is-closing' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && finish(false)}>
      <div className={`result-dialog result-${type}`}>
        <div className="result-burst">
          {Array.from({ length: 10 }).map((_, i) => <i key={i} style={{ '--a': i * 36 + 'deg' }} />)}
        </div>
        <div className="result-icon"><ResultIcon type={type} /></div>
        <h3>{dlg.title}</h3>
        {dlg.message && <p>{dlg.message}</p>}
        <div className="result-actions">
          {dlg.confirm ? (
            <>
              <Button variant="ghost" onClick={() => finish(false)}>{dlg.cancelText || t('Cancel')}</Button>
              <Button variant={dlg.danger ? 'danger' : 'primary'} icon={dlg.danger ? 'trash' : 'check'} onClick={() => finish(true)}>
                {dlg.confirmText || t('Confirm')}
              </Button>
            </>
          ) : (
            <Button variant={type === 'error' ? 'danger' : type === 'success' ? 'success' : 'primary'} onClick={() => finish(true)} className="w-full">
              {type === 'error' ? t('Try again') : t('Great, continue')}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function UIProvider({ children }) {
  const t = useT();
  const [toasts, setToasts] = useState([]);
  const [dlg, setDlg] = useState(null);
  const resolver = useRef(null);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((t) => t.map((x) => (x.id === id ? { ...x, leaving: true } : x)));
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 300);
  }, []);

  const toast = useCallback((message, type = 'success', title) => {
    const id = ++idRef.current;
    setToasts((t) => [...t, { id, message, type, title }]);
    sound.play(type === 'error' ? 'error' : 'pop');
    setTimeout(() => dismiss(id), 3800);
  }, [dismiss]);

  const openDialog = useCallback((opts) => new Promise((resolve) => {
    resolver.current = resolve;
    setDlg({ ...opts, key: Date.now() });
    sound.play(opts.type === 'error' ? 'error' : opts.type === 'success' ? 'success' : 'warning');
  }), []);

  const api = {
    toast,
    success: (title, message) => openDialog({ type: 'success', title, message }),
    error: (title, message) => openDialog({ type: 'error', title, message }),
    warning: (title, message) => openDialog({ type: 'warning', title, message }),
    confirm: (opts) => openDialog({ type: 'warning', confirm: true, ...opts }),
  };

  return (
    <UICtx.Provider value={api}>
      {children}
      {dlg && (
        <ResultDialog
          key={dlg.key}
          dlg={dlg}
          onDone={(v) => { setDlg(null); resolver.current && resolver.current(v); }}
        />
      )}
      <div className="toasts">
        {toasts.map((x) => (
          <div key={x.id} className={`toast toast-${x.type} ${x.leaving ? 'is-leaving' : ''}`}>
            <div className="toast-icon"><Icon name={x.type === 'error' ? 'alert' : x.type === 'info' ? 'bell' : 'check'} size={16} /></div>
            <div className="toast-body">
              <b>{x.title || (x.type === 'error' ? t('Error') : x.type === 'info' ? t('Info') : t('Success'))}</b>
              <span>{x.message}</span>
            </div>
            <button className="icon-btn sm" onClick={() => dismiss(x.id)}><Icon name="x" size={14} /></button>
            <i className="toast-bar" />
          </div>
        ))}
      </div>
    </UICtx.Provider>
  );
}
