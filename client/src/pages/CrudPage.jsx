import React, { useEffect, useMemo, useState } from 'react';
import { RESOURCES } from '../config/resources.js';
import { api } from '../utils/api.js';
import { money, niceDate, statusTone } from '../utils/format.js';
import { useUI } from '../components/UIProvider.jsx';
import { DataTable } from '../components/DataTable.jsx';
import { Modal } from '../components/Modal.jsx';
import { Field } from '../components/Field.jsx';
import { Select } from '../components/Select.jsx';
import { Button } from '../components/Button.jsx';
import { Icon } from '../components/Icon.jsx';
import { useT } from '../utils/i18n.jsx';

// One generic page for every resource in config/resources.js
export function CrudPage({ resource }) {
  const cfg = RESOURCES[resource];
  const ui = useUI();
  const t = useT();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // { mode: 'add'|'edit', data }
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [shake, setShake] = useState(false);
  const [lookups, setLookups] = useState({});

  useEffect(() => {
    let alive = true;
    setLoading(true);
    api.list(resource)
      .then((d) => alive && setRows(d))
      .catch((e) => ui.error(t('Could not load data'), e.message))
      .finally(() => alive && setLoading(false));
    // load options for related selects
    const rel = [...new Set(cfg.fields.filter((f) => f.optionsFrom).map((f) => f.optionsFrom))];
    Promise.all(rel.map((r) => api.list(r).then((d) => [r, d]).catch(() => [r, []]))).then((pairs) => {
      if (alive) setLookups(Object.fromEntries(pairs));
    });
    return () => { alive = false; };
  }, [resource]);

  const columns = useMemo(() => cfg.columns.map((key) => {
    const f = cfg.fields.find((x) => x.key === key) || { key, label: key };
    const col = { key, label: f.label, type: f.type, editable: ['text', 'number', 'money', 'phone', 'email'].includes(f.type) };
    if (key === 'status' || key === 'priority') col.render = (r) => r[key] ? <span className={`badge badge-${statusTone(r[key])}`}><i />{t(r[key])}</span> : '—';
    else if (f.type === 'money') col.render = (r) => <span className="mono">{money(r[key])}</span>;
    else if (f.type === 'date') col.render = (r) => niceDate(r[key]);
    else if (cfg.columns[0] === key) col.render = (r) => (
      <span className="cell-main"><span className="cell-ic"><Icon name={cfg.icon} size={15} /></span>{r[key]}</span>
    );
    return col;
  }), [resource, t]);

  function openAdd() { setForm({}); setErrors({}); setModal({ mode: 'add' }); }
  function openEdit(row) { setForm({ ...row }); setErrors({}); setModal({ mode: 'edit', data: row }); }

  function validate() {
    const e = {};
    cfg.fields.forEach((f) => {
      const v = form[f.key];
      if (f.required && (v === undefined || v === null || String(v).trim() === '')) e[f.key] = t('{x} is required', { x: t(f.label) });
      if (f.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)) e[f.key] = t('Enter a valid email');
      if ((f.type === 'money' || f.type === 'number') && v !== undefined && v !== '' && isNaN(Number(v))) e[f.key] = t('Must be a number');
    });
    return e;
  }

  async function save() {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      ui.error(t('Please check the form'), t('{n} field(s) need your attention.', { n: Object.keys(e).length }));
      return;
    }
    const data = {};
    cfg.fields.forEach((f) => {
      const v = form[f.key];
      data[f.key] = (f.type === 'money' || f.type === 'number') && v !== '' && v !== undefined ? Number(v) : v;
    });
    setSaving(true);
    try {
      if (modal.mode === 'add') {
        const doc = await api.create(resource, data);
        setRows((r) => [doc, ...r]);
      } else {
        const doc = await api.update(resource, modal.data._id, data);
        setRows((r) => r.map((x) => (x._id === modal.data._id ? { ...x, ...doc } : x)));
      }
      setModal(null);
      ui.success(
        t(modal.mode === 'add' ? '{x} added!' : '{x} updated!', { x: t(cfg.singular) }),
        t('Your changes were saved successfully.')
      );
    } catch (err) {
      ui.error(t('Save failed'), err.message);
    } finally {
      setSaving(false);
    }
  }

  async function remove(row) {
    const label = row[cfg.columns[0]];
    const ok = await ui.confirm({
      title: t('Delete this record?'),
      message: t('"{x}" will be removed permanently. This cannot be undone.', { x: label }),
      confirmText: t('Yes, delete'),
      danger: true,
    });
    if (!ok) return;
    try {
      await api.remove(resource, row._id);
      setRows((r) => r.filter((x) => x._id !== row._id));
      ui.toast(t('"{x}" was deleted', { x: label }), 'success', t('Deleted'));
    } catch (err) {
      ui.error(t('Delete failed'), err.message);
    }
  }

  async function inlineSave(id, patch) {
    try {
      const doc = await api.update(resource, id, patch);
      setRows((r) => r.map((x) => (x._id === id ? { ...x, ...doc, ...patch } : x)));
      ui.toast(t('Cell updated'), 'success', t('Saved'));
    } catch (err) {
      ui.error(t('Update failed'), err.message);
    }
  }

  const statusCounts = useMemo(() => {
    const m = {};
    rows.forEach((r) => { if (r.status) m[r.status] = (m[r.status] || 0) + 1; });
    return Object.entries(m).slice(0, 3);
  }, [rows]);
  const moneyField = cfg.fields.find((f) => f.type === 'money');
  const moneyTotal = moneyField ? rows.reduce((s, r) => s + Number(r[moneyField.key] || 0), 0) : null;

  function optionsFor(f) {
    if (f.options) return f.options.map((o) => ({ value: o, label: t(o) }));
    const list = lookups[f.optionsFrom] || [];
    return list.map((x) => String(x[f.optionLabel] ?? '')).filter(Boolean);
  }

  return (
    <div className="page">
      <div className="page-head">
        <div className="page-title">
          <div className="page-ic"><Icon name={cfg.icon} size={22} /></div>
          <div>
            <h1>{t(cfg.title)}</h1>
            <p>{t('Manage all {x} in one place.', { x: t(cfg.title) })}</p>
          </div>
        </div>
        <Button icon="plus" onClick={openAdd}>{t('Add {x}', { x: t(cfg.singular) })}</Button>
      </div>

      <div className="mini-stats">
        <div className="mini-stat" style={{ animationDelay: '0ms' }}>
          <span className="mini-ic tone-primary"><Icon name={cfg.icon} size={17} /></span>
          <div><small>{t('Total')}</small><b>{loading ? '…' : rows.length}</b></div>
        </div>
        {moneyTotal !== null && (
          <div className="mini-stat" style={{ animationDelay: '60ms' }}>
            <span className="mini-ic tone-success"><Icon name="coins" size={17} /></span>
            <div><small>{t('Total {x}', { x: t(moneyField.label) })}</small><b>{loading ? '…' : money(moneyTotal)}</b></div>
          </div>
        )}
        {statusCounts.map(([s, n], i) => (
          <div className="mini-stat" key={s} style={{ animationDelay: (i + 2) * 60 + 'ms' }}>
            <span className={`mini-ic tone-${statusTone(s)}`}><Icon name="dot" size={17} strokeWidth={6} /></span>
            <div><small>{t(s)}</small><b>{n}</b></div>
          </div>
        ))}
      </div>

      <DataTable
        title={t(cfg.title)}
        columns={columns}
        rows={rows}
        loading={loading}
        onEdit={openEdit}
        onDelete={remove}
        onInlineSave={inlineSave}
      />

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        icon={modal?.mode === 'edit' ? 'edit' : 'plus'}
        title={t(modal?.mode === 'edit' ? 'Edit {x}' : 'New {x}', { x: t(cfg.singular) })}
        subtitle={t('Fields marked * are required.')}
        footer={(
          <>
            <Button variant="ghost" onClick={() => setModal(null)}>{t('Cancel')}</Button>
            <Button icon="check" loading={saving} onClick={save}>{modal?.mode === 'edit' ? t('Save changes') : t('Create')}</Button>
          </>
        )}
      >
        <div className={`form-grid ${shake ? 'shake' : ''}`}>
          {cfg.fields.map((f, i) => (
            <div key={f.key} className={`form-cell ${f.type === 'textarea' ? 'span-2' : ''}`} style={{ animationDelay: i * 40 + 'ms' }}>
              {f.type === 'select' ? (
                <Select
                  label={t(f.label)}
                  required={f.required}
                  value={form[f.key] ?? ''}
                  onChange={(v) => { setForm({ ...form, [f.key]: v }); if (errors[f.key]) setErrors({ ...errors, [f.key]: undefined }); }}
                  options={optionsFor(f)}
                  error={errors[f.key]}
                />
              ) : (
                <Field
                  label={f.type === 'money' ? t(f.label) + ' (ETB)' : t(f.label)}
                  icon={f.icon || (f.type === 'money' ? 'coins' : f.type === 'date' ? 'calendar' : f.type === 'number' ? 'hash' : undefined)}
                  type={f.type === 'money' || f.type === 'number' ? 'number' : f.type === 'phone' ? 'tel' : f.type}
                  textarea={f.type === 'textarea'}
                  required={f.required}
                  value={form[f.key]}
                  onChange={(v) => { setForm({ ...form, [f.key]: v }); if (errors[f.key]) setErrors({ ...errors, [f.key]: undefined }); }}
                  error={errors[f.key]}
                />
              )}
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
