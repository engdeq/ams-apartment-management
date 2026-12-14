import React from 'react';
import { Icon } from './Icon.jsx';
import { sound } from '../utils/sound.js';

// Animated button: ripple on click, hover lift, shine sweep, loading spinner.
export function Button({
  children, variant = 'primary', size = 'md', icon, iconRight, loading = false,
  className = '', onClick, type = 'button', disabled, silent = false, ...rest
}) {
  function handleClick(e) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const d = Math.max(rect.width, rect.height) * 2;
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = d + 'px';
    ripple.style.left = e.clientX - rect.left - d / 2 + 'px';
    ripple.style.top = e.clientY - rect.top - d / 2 + 'px';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 650);
    if (!silent) sound.play('click');
    onClick && onClick(e);
  }

  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${loading ? 'is-loading' : ''} ${!children ? 'btn-icon-only' : ''} ${className}`}
      onClick={handleClick}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <span className="spinner" /> : icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} />}
      {children && <span>{children}</span>}
      {iconRight && !loading && <Icon name={iconRight} size={16} />}
    </button>
  );
}
