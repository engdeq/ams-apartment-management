import React, { useEffect, useMemo, useState } from 'react';
import { Icon } from './Icon.jsx';
import { Select } from './Select.jsx';
import { Button } from './Button.jsx';
import { sound } from '../utils/sound.js';
import { useT } from '../utils/i18n.jsx';

// Table with search, status filter, sorting, pagination, CSV export,
// double-click inline editing and animated rows.
// columns: [{ key, label, render(row), editable, type }]
export function DataTable({ columns, rows, loading, onEdit, onDelete, onInlineSave, title, actions }) {
  const t = useT();
  const [q, setQ] = useState('');
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const [page, setPage] = useState(1);
  const [size, setSize] = useState('8');
  const [status, setStatus] = useState('all');
  const [editing, setEditing] = useState(null); // { id, key, value }
  const [flash, setFlash] = useState(null);

  const hasStatus = columns.some((c) => c.key === 'status');
  const statusOptions = useMemo(() => {
    const set = new Set(rows.map((r) => r.status).filter(Boolean));
    return [{ value: 'all', label: t('All statuses') }, ...[...set].map((s) => ({ value: s, label: t(s) }))];
  }, [rows, t]);

  const filtered = useMemo(() => {
    let out = rows;
    if (status !== 'all') out = out.filter((r) => r.status === status);
    if (q) {
      const s = q.toLowerCase();
      out = out.filter((r) => columns.some((c) => String(r[c.key] ?? '').toLowerCase().includes(s)));
    }
    if (sort.key) {
      out = [...out].sort((a, b) => {
        const x = a[sort.key], y = b[sort.key];
        if (typeof x === 'number' && typeof y === 'number') return (x - y) * sort.dir;
        return String(x ?? '').localeCompare(String(y ?? '')) * sort.dir;
      });
    }
    return out;
  }, [rows, q, sort, status, columns]);

  const per = Number(size);
  const pages = Math.max(1, Math.ceil(filtered.length / per));
  useEffect(() => { if (page > pages) setPage(pages); }, [pages]);
  const visible = filtered.slice((page - 1) * per, page * per);

  function toggleSort(key) {
    sound.play('click');
    setSort((s) => (s.key === key ? { key, dir: -s.dir } : { key, dir: 1 }));
  }

  function startEdit(row, col) {
    if (!col.editable || !onInlineSave) return;
    sound.play('pop');
    setEditing({ id: row._id, key: col.key, value: row[col.key] ?? '', type: col.type });
  }

  async function commitEdit() {
    if (!editing) return;
    const e = editing;
    setEditing(null);
    const val = e.type === 'number' || e.type === 'money' ? Number(e.value) : e.value;
    await onInlineSave(e.id, { [e.key]: val });
    setFlash(e.id + e.key);
    setTimeout(() => setFlash(null), 1200);
  }

  function exportCsv() {
    const head = columns.map((c) => c.label).join(',');
    const body = filtered.map((r) => columns.map((c) => `"${String(r[c.key] ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([head + '\n' + body], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (title || 'export') + '.csv';
    a.click();
  }

  return (
    <div className="table-card">
      <div className="table-toolbar">
        <div className="search">
          <Icon name="search" size={16} />
          <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder={t('Search {x}…', { x: title || '' })} />
          {q && <button className="icon-btn sm" onClick={() => setQ('')}><Icon name="x" size={14} /></button>}
        </div>
        <div className="toolbar-right">
          {hasStatus && (
            <div style={{ width: 170 }}>
              <Select compact icon="filter" value={status} onChange={(v) => { setStatus(v); setPage(1); }} options={statusOptions} searchable={false} />
            </div>
          )}
          <Button variant="ghost" size="sm" icon="download" onClick={exportCsv}>{t('Export')}</Button>
          {actions}
        </div>
      </div>

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} onClick={() => toggleSort(c.key)} className={sort.key === c.key ? 'is-sorted' : ''}>
                  <span>{t(c.label)}</span>
                  <Icon name={sort.key === c.key ? (sort.dir === 1 ? 'chevronDown' : 'chevronDown') : 'sort'} size={13}
                    className={`sort-ic ${sort.key === c.key && sort.dir === -1 ? 'flip' : ''}`} />
                </th>
              ))}
              {(onEdit || onDelete) && <th className="th-actions">{t('Actions')}</th>}
            </tr>
          </thead>
          <tbody>
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <tr key={'sk' + i} className="sk-row">
                {columns.map((c) => <td key={c.key}><span className="sk-line" /></td>)}
                {(onEdit || onDelete) && <td><span className="sk-line short" /></td>}
              </tr>
            ))}
            {!loading && visible.map((r, i) => (
              <tr key={r._id} className="row-in" style={{ animationDelay: i * 45 + 'ms' }}>
                {columns.map((c) => {
                  const isEditing = editing && editing.id === r._id && editing.key === c.key;
                  return (
                    <td
                      key={c.key}
                      onDoubleClick={() => startEdit(r, c)}
                      className={`${c.editable && onInlineSave ? 'is-editable' : ''} ${flash === r._id + c.key ? 'is-flash' : ''}`}
                      title={c.editable && onInlineSave ? t('Double-click to edit') : undefined}
                    >
                      {isEditing ? (
                        <input
                          className="cell-input"
                          autoFocus
                          type={c.type === 'number' || c.type === 'money' ? 'number' : c.type === 'date' ? 'date' : 'text'}
                          value={editing.value}
                          onChange={(e) => setEditing({ ...editing, value: e.target.value })}
                          onBlur={commitEdit}
                          onKeyDown={(e) => { if (e.key === 'Enter') commitEdit(); if (e.key === 'Escape') setEditing(null); }}
                        />
                      ) : c.render ? c.render(r) : (r[c.key] ?? '—')}
                    </td>
                  );
                })}
                {(onEdit || onDelete) && (
                  <td className="td-actions">
                    {onEdit && <button className="act act-edit" onClick={() => { sound.play('click'); onEdit(r); }} title={t('Edit')}><Icon name="edit" size={15} /></button>}
                    {onDelete && <button className="act act-del" onClick={() => { sound.play('click'); onDelete(r); }} title={t('Delete')}><Icon name="trash" size={15} /></button>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {!loading && filtered.length === 0 && (
          <div className="empty">
            <div className="empty-ic"><Icon name="search" size={26} /></div>
            <b>{t('No records found')}</b>
            <span>{t('Try another search or add a new record.')}</span>
          </div>
        )}
      </div>

      <div className="table-foot">
        <span className="muted">
          {t('Showing')} <b>{filtered.length ? (page - 1) * per + 1 : 0}–{Math.min(page * per, filtered.length)}</b> {t('of')} <b>{filtered.length}</b>
        </span>
        <div className="pager">
          <div style={{ width: 110 }}>
            <Select compact value={size} onChange={(v) => { setSize(v); setPage(1); }} searchable={false}
              options={['5', '8', '15', '50'].map((n) => ({ value: n, label: t('{n} / page', { n }) }))} />
          </div>
          <button className="page-btn" disabled={page === 1} onClick={() => { sound.play('click'); setPage(page - 1); }}><Icon name="chevronLeft" size={16} className="flip-rtl" /></button>
          {Array.from({ length: pages }).slice(0, 7).map((_, i) => (
            <button key={i} className={`page-btn ${page === i + 1 ? 'is-active' : ''}`} onClick={() => { sound.play('click'); setPage(i + 1); }}>{i + 1}</button>
          ))}
          <button className="page-btn" disabled={page === pages} onClick={() => { sound.play('click'); setPage(page + 1); }}><Icon name="chevronRight" size={16} className="flip-rtl" /></button>
        </div>
      </div>
    </div>
  );
}
