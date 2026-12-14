import { RESOURCES } from '../config/resources.js';

// Talks to the Node API. If the server can't be reached, it switches to
// demo mode and keeps data in memory, so the UI always works.
const demoStore = {};
let demoMode = false;
let nextId = 1000;

function seed(resource) {
  if (!demoStore[resource]) {
    const cfg = RESOURCES[resource];
    demoStore[resource] = (cfg ? cfg.seed : []).map((r, i) => ({ _id: resource + '-' + (i + 1), ...r }));
  }
  return demoStore[resource];
}

function base() {
  return window.__API_URL__ || 'http://localhost:5000/api';
}

function token() {
  try { return localStorage.getItem('ams_token'); } catch (e) { return null; }
}

async function request(method, path, body) {
  if (demoMode || window.__DEMO__) throw Object.assign(new Error('demo'), { offline: true });
  let res;
  try {
    res = await fetch(base() + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token() ? { Authorization: 'Bearer ' + token() } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    demoMode = true;
    throw Object.assign(new Error('offline'), { offline: true });
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/auth/login') {
    try { localStorage.removeItem('ams_token'); } catch (e) {}
    window.location.reload();
  }
  if (!res.ok) throw Object.assign(new Error(data.message || 'Request failed'), { status: res.status });
  return data;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const api = {
  isDemo: () => demoMode || !!window.__DEMO__,

  async login(email, password) {
    try {
      return await request('POST', '/auth/login', { email, password });
    } catch (e) {
      if (!e.offline) throw e;
      await wait(900);
      if (email === 'admin@ams.com' && password === 'admin123') {
        return { token: 'demo-token', user: { name: 'Admin', email } };
      }
      throw new Error('Email or password is incorrect. Demo: admin@ams.com / admin123');
    }
  },

  async list(resource) {
    try { return await request('GET', '/' + resource); } catch (e) {
      if (!e.offline) throw e;
      await wait(250);
      return [...seed(resource)];
    }
  },

  async create(resource, data) {
    try { return await request('POST', '/' + resource, data); } catch (e) {
      if (!e.offline) throw e;
      await wait(700);
      const doc = { _id: resource + '-' + nextId++, ...data };
      seed(resource).unshift(doc);
      return doc;
    }
  },

  async update(resource, id, data) {
    try { return await request('PUT', '/' + resource + '/' + id, data); } catch (e) {
      if (!e.offline) throw e;
      await wait(600);
      const list = seed(resource);
      const i = list.findIndex((r) => r._id === id);
      if (i >= 0) list[i] = { ...list[i], ...data };
      return list[i];
    }
  },

  async remove(resource, id) {
    try { return await request('DELETE', '/' + resource + '/' + id); } catch (e) {
      if (!e.offline) throw e;
      await wait(500);
      demoStore[resource] = seed(resource).filter((r) => r._id !== id);
      return { ok: true };
    }
  },
};
