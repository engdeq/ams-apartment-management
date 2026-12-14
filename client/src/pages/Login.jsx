import React, { useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Field } from '../components/Field.jsx';
import { Button } from '../components/Button.jsx';
import { api } from '../utils/api.js';
import { sound } from '../utils/sound.js';
import { useUI } from '../components/UIProvider.jsx';
import { useT } from '../utils/i18n.jsx';
import { LanguageMenu } from '../components/LanguageMenu.jsx';

export function Login({ onLogin }) {
  const ui = useUI();
  const t = useT();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [shake, setShake] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const er = {};
    if (!email) er.email = t('Email is required');
    if (!password) er.password = t('Password is required');
    setErrors(er);
    if (Object.keys(er).length) { setShake(true); sound.play('error'); setTimeout(() => setShake(false), 500); return; }
    setLoading(true);
    try {
      const res = await api.login(email, password);
      try { if (remember) localStorage.setItem('ams_token', res.token); } catch (x) {}
      setDone(true);
      sound.play('login');
      setTimeout(() => onLogin(res.user), 900);
    } catch (err) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      ui.error(t('Sign in failed'), t(err.message));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`login ${done ? 'is-done' : ''}`}>
      <div className="login-bg"><i /><i /><i /></div>
      <div className="login-lang"><LanguageMenu variant="pill" /></div>
      <form className={`login-card ${shake ? 'shake' : ''}`} onSubmit={submit}>
        <div className="login-logo"><Icon name="building" size={28} /></div>
        <h1>{t('Apartment Management System')}</h1>
        <p className="muted">{t('Sign in to your account to continue')}</p>

        <div className="demo-note">
          <Icon name="sparkles" size={16} />
          <span><b>{t('Demo mode')}</b> · admin@ams.com / admin123</span>
        </div>

        <div className="login-fields">
          <Field label={t('Email or Username')} icon="mail" value={email} onChange={setEmail} error={errors.email} autoComplete="username" />
          <Field
            label={t('Password')} icon="lock" type={show ? 'text' : 'password'} value={password} onChange={setPassword}
            error={errors.password} autoComplete="current-password"
            rightSlot={<button type="button" className="icon-btn sm" onClick={() => setShow(!show)}><Icon name={show ? 'eyeOff' : 'eye'} size={16} /></button>}
          />
        </div>

        <label className="check">
          <input type="checkbox" checked={remember} onChange={(e) => { sound.play('click'); setRemember(e.target.checked); }} />
          <span className="check-box"><Icon name="check" size={12} strokeWidth={3} /></span>
          {t('Remember me for 30 days')}
        </label>

        <Button type="submit" size="lg" className="w-full" loading={loading} iconRight={done ? 'check' : 'chevronRight'}>
          {done ? t('Welcome!') : t('Sign In')}
        </Button>
      </form>
    </div>
  );
}
