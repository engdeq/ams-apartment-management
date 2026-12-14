import React, { useState } from 'react';
import { Icon } from './Icon.jsx';

// Floating-label text input / textarea with icon, focus glow and error shake.
export function Field({ label, icon, type = 'text', value, onChange, error, required, textarea, rightSlot, ...rest }) {
  const [focus, setFocus] = useState(false);
  const filled = value !== undefined && value !== null && String(value) !== '';
  const cls = `field ${focus ? 'is-focus' : ''} ${filled || type === 'date' ? 'is-filled' : ''} ${error ? 'is-error' : ''} ${icon ? 'has-icon' : ''} ${textarea ? 'is-textarea' : ''}`;
  const props = {
    value: value ?? '',
    onChange: (e) => onChange && onChange(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    placeholder: ' ',
    ...rest,
  };
  return (
    <div className={cls}>
      {icon && <Icon name={icon} size={17} className="field-icon" />}
      {textarea ? <textarea rows={3} {...props} /> : <input type={type} {...props} />}
      <label>{label}{required && <b className="req">*</b>}</label>
      {rightSlot && <div className="field-right">{rightSlot}</div>}
      <span className="field-line" />
      {error && <small className="field-error"><Icon name="alert" size={13} /> {error}</small>}
    </div>
  );
}
