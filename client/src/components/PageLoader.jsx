import React from 'react';
import { Icon } from './Icon.jsx';
import { useT } from '../utils/i18n.jsx';

// 2-second page loader: orbiting rings around the page icon + progress bar + skeleton.
export function PageLoader({ icon = 'dashboard', label = 'Loading', duration = 2000 }) {
  const t = useT();
  return (
    <div className="page-loader" style={{ '--dur': duration + 'ms' }}>
      <div className="loader-orb">
        <span className="ring r1" />
        <span className="ring r2" />
        <span className="ring r3" />
        <span className="orbit"><i /></span>
        <div className="loader-core"><Icon name={icon} size={30} /></div>
      </div>
      <h4>{t(label)}</h4>
      <p className="loader-dots">{t('Preparing your data')}<span>.</span><span>.</span><span>.</span></p>
      <div className="loader-bar"><i /></div>
      <div className="loader-skeleton">
        {[0, 1, 2].map((i) => <div key={i} className="sk-card" style={{ animationDelay: i * 120 + 'ms' }} />)}
      </div>
    </div>
  );
}
