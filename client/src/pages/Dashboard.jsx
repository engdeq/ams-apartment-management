import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Button } from '../components/Button.jsx';
import { money, statusTone, initials, niceDate } from '../utils/format.js';
import { api } from '../utils/api.js';
import { useI18n } from '../utils/i18n.jsx';

function CountUp({ to, prefix = '', duration = 1400 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf; const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{prefix}{v.toLocaleString('en-US')}</>;
}

const REVENUE = [182, 195, 176, 210, 228, 241, 236, 259, 268, 281, 276, 302];
const EXPENSE = [64, 71, 58, 80, 76, 90, 84, 88, 95, 92, 99, 104];
function AreaChart() {
  const { t, info } = useI18n();
  const MONTHS = Array.from({ length: 12 }, (_, i) => {
    try { return new Date(2026, i, 1).toLocaleDateString(info.locale, { month: 'short' }); } catch (e) { return String(i + 1); }
  });
  const W = 640, H = 220, P = 28;
  const max = 320;
  const x = (i) => P + (i * (W - P * 2)) / (REVENUE.length - 1);
  const y = (v) => H - P - (v / max) * (H - P * 2);
  const line = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = (arr) => `${line(arr)} L${x(arr.length - 1)},${H - P} L${x(0)},${H - P} Z`;
  const [hover, setHover] = useState(null);
  return (
    <div className="chart-wrap">
      <svg viewBox={`0 0 ${W} ${H}`} className="area-chart" onMouseLeave={() => setHover(null)}>
        <defs>
          <linearGradient id="gRev" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#7c6cff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7c6cff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gExp" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={P} x2={W - P} y1={P + i * ((H - P * 2) / 3)} y2={P + i * ((H - P * 2) / 3)} className="grid" />)}
        <path d={area(REVENUE)} fill="url(#gRev)" className="area-fill" />
        <path d={area(EXPENSE)} fill="url(#gExp)" className="area-fill" />
        <path d={line(REVENUE)} className="area-line rev" />
        <path d={line(EXPENSE)} className="area-line exp" />
        {MONTHS.map((m, i) => (
          <g key={m}>
            <text x={x(i)} y={H - 6} className="axis">{m}</text>
            <rect x={x(i) - 22} y={0} width={44} height={H - P} fill="transparent" onMouseEnter={() => setHover(i)} />
          </g>
        ))}
        {hover !== null && (
          <g className="hover-g">
            <line x1={x(hover)} x2={x(hover)} y1={P} y2={H - P} className="hover-line" />
            <circle cx={x(hover)} cy={y(REVENUE[hover])} r="5" className="dot rev" />
            <circle cx={x(hover)} cy={y(EXPENSE[hover])} r="5" className="dot exp" />
          </g>
        )}
      </svg>
      {hover !== null && (
        <div className="chart-tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <b>{MONTHS[hover]} 2026</b>
          <span><i className="lg rev" />{t('Revenue')} {money(REVENUE[hover] * 1000)}</span>
          <span><i className="lg exp" />{t('Expenses')} {money(EXPENSE[hover] * 1000)}</span>
        </div>
      )}
    </div>
  );
}

function Donut({ value, total }) {
  const { t } = useI18n();
  const r = 54, c = 2 * Math.PI * r;
  const pct = total ? value / total : 0;
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.strokeDashoffset = c;
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.strokeDashoffset = c * (1 - pct); }));
  }, [pct]);
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={r} className="donut-bg" />
        <circle ref={ref} cx="70" cy="70" r={r} className="donut-fg" strokeDasharray={c} strokeDashoffset={c} />
      </svg>
      <div className="donut-center"><b>{Math.round(pct * 100)}%</b><span>{t('Occupied')}</span></div>
    </div>
  );
}

export function Dashboard({ onNavigate }) {
  const { t } = useI18n();
  const [payments, setPayments] = useState([]);
  const [apts, setApts] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [maint, setMaint] = useState([]);

  useEffect(() => {
    api.list('payments').then(setPayments).catch(() => {});
    api.list('apartments').then(setApts).catch(() => {});
    api.list('tenants').then(setTenants).catch(() => {});
    api.list('maintenance').then(setMaint).catch(() => {});
  }, []);

  const occupied = apts.filter((a) => a.status === 'Occupied').length;
  const collected = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + Number(p.amount || 0), 0);
  const openMaint = maint.filter((m) => m.status !== 'Completed').length;

  const KPIS = [
    { label: t('Rent collected (Dec)'), value: collected, prefix: 'ETB ', icon: 'cash', tone: 'primary', delta: '+12.4%', up: true },
    { label: t('Active tenants'), value: tenants.filter((t) => t.status === 'Active').length, icon: 'users', tone: 'success', delta: '+3', up: true },
    { label: t('Apartments'), value: apts.length, icon: 'door', tone: 'info', delta: t('{n} vacant', { n: apts.length - occupied }), up: true },
    { label: t('Open maintenance'), value: openMaint, icon: 'wrench', tone: 'warning', delta: t('{n} urgent', { n: maint.filter((m) => m.priority === 'Urgent' && m.status !== 'Completed').length }), up: false },
  ];

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-text">
          <span className="hero-chip"><Icon name="sparkles" size={14} /> {t('Good day')}</span>
          <h1>{t('Welcome back, Admin')} 👋</h1>
          <p>{t('Here is what is happening across your buildings today.')}</p>
          <div className="hero-actions">
            <Button icon="plus" onClick={() => onNavigate('tenants')}>{t('Add tenant')}</Button>
            <Button variant="glass" icon="cash" onClick={() => onNavigate('payments')}>{t('Record payment')}</Button>
          </div>
        </div>
        <div className="hero-art">
          <div className="float-card fc1"><Icon name="cash" size={16} /> {t('ETB 18,000 received')}</div>
          <div className="float-card fc2"><Icon name="check" size={16} /> {t('Lease signed')}</div>
          <div className="hero-building">
            {Array.from({ length: 15 }).map((_, i) => <i key={i} style={{ animationDelay: (i * 137) % 2000 + 'ms' }} />)}
          </div>
        </div>
      </div>

      <div className="kpis">
        {KPIS.map((k, i) => (
          <div key={k.label} className={`kpi tone-${k.tone}`} style={{ animationDelay: i * 80 + 'ms' }}>
            <div className="kpi-top">
              <span className="kpi-ic"><Icon name={k.icon} size={20} /></span>
              <span className={`kpi-delta ${k.up ? 'up' : 'down'}`}><Icon name={k.up ? 'trendUp' : 'alert'} size={13} />{k.delta}</span>
            </div>
            <b className="kpi-val"><CountUp to={k.value} prefix={k.prefix} /></b>
            <span className="kpi-label">{k.label}</span>
            <span className="kpi-glow" />
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <div className="card chart-card">
          <div className="card-head">
            <div><h3>{t('Revenue vs expenses')}</h3><span className="muted">{t('Last 12 months')}</span></div>
            <div className="legend"><span><i className="lg rev" />{t('Revenue')}</span><span><i className="lg exp" />{t('Expenses')}</span></div>
          </div>
          <AreaChart />
        </div>
        <div className="card">
          <div className="card-head"><div><h3>{t('Occupancy')}</h3><span className="muted">{t('All buildings')}</span></div></div>
          <Donut value={occupied} total={apts.length} />
          <div className="occ-list">
            {['Occupied', 'Vacant', 'Reserved', 'Maintenance'].map((s) => (
              <div key={s}><span className={`badge badge-${statusTone(s)}`}><i />{t(s)}</span><b>{apts.filter((a) => a.status === s).length}</b></div>
            ))}
          </div>
        </div>
      </div>

      <div className="dash-grid">
        <div className="card">
          <div className="card-head">
            <div><h3>{t('Recent payments')}</h3><span className="muted">{t('Latest transactions')}</span></div>
            <Button variant="ghost" size="sm" iconRight="chevronRight" onClick={() => onNavigate('payments')}>{t('View all')}</Button>
          </div>
          <div className="recent">
            {payments.slice(0, 5).map((p, i) => (
              <div key={p._id} className="recent-row row-in" style={{ animationDelay: i * 60 + 'ms' }}>
                <span className="avatar sm">{initials(p.tenant)}</span>
                <div className="recent-main"><b>{p.tenant}</b><small>{p.method} · {niceDate(p.date)}</small></div>
                <span className={`badge badge-${statusTone(p.status)}`}><i />{t(p.status)}</span>
                <b className="mono">{money(p.amount)}</b>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-head"><div><h3>{t('Quick actions')}</h3><span className="muted">{t('Shortcuts')}</span></div></div>
          <div className="quick">
            {[
              ['building', 'Add building', 'buildings'], ['file', 'New lease', 'leases'], ['receipt', 'Invoices', 'invoices'],
              ['wrench', 'Maintenance', 'maintenance'], ['calendar', 'Bookings', 'bookings'], ['message', 'Send SMS', 'sms'],
            ].map(([ic, l, k], i) => (
              <button key={k} className="quick-btn" style={{ animationDelay: i * 50 + 'ms' }} onClick={() => onNavigate(k)}>
                <span><Icon name={ic} size={20} /></span>{t(l)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
