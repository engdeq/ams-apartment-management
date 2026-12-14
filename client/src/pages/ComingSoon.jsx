import React from 'react';
import { Icon } from '../components/Icon.jsx';
import { Button } from '../components/Button.jsx';
import { useUI } from '../components/UIProvider.jsx';
import { useT } from '../utils/i18n.jsx';

// Placeholder for modules not built yet (reports, backup, SMS, settings…)
export function ComingSoon({ item, onNavigate }) {
  const ui = useUI();
  const t = useT();
  return (
    <div className="page">
      <div className="page-head">
        <div className="page-title">
          <div className="page-ic"><Icon name={item.icon} size={22} /></div>
          <div><h1>{t(item.label)}</h1><p>{t('{x} module', { x: t(item.group) })}</p></div>
        </div>
      </div>
      <div className="card soon">
        <div className="soon-art">
          <span className="ring r1" /><span className="ring r2" />
          <div className="soon-core"><Icon name="rocket" size={34} /></div>
        </div>
        <h2>{t('{x} is next on the roadmap', { x: t(item.label) })}</h2>
        <p className="muted">{t('The layout, loader and components are ready. Connect this page to its API route.')}</p>
        <div className="soon-actions">
          <Button variant="ghost" icon="dashboard" onClick={() => onNavigate('dashboard')}>{t('Back to dashboard')}</Button>
          <Button icon="bell" onClick={() => ui.toast(t("We'll let you know when {x} is ready", { x: t(item.label) }), 'info', t('Noted'))}>{t('Notify me')}</Button>
        </div>
      </div>
    </div>
  );
}
