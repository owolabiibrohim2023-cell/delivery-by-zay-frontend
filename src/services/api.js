// ============================================================
// DBZ centralized API configuration.
// Every backend request in the app goes through this module —
// never scatter fetch() calls inside page components.
//
// Set VITE_API_BASE_URL (e.g. https://d3z-api.onrender.com or leave empty
// to use the same origin + the Vite /api proxy) to connect the FastAPI
// backend. When it is not set the app runs in clearly-labelled mock mode.
// ============================================================

import { DEV_SESSION_KEY } from '../data/mock/devStore.js';

export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '')
  .trim()
  .replace(/\/+$/, '');

export const USE_MOCK = API_BASE_URL === '';
export const AUTH_EXPIRED_EVENT = 'd3z:auth-expired';

export const MOCK_MODE_NOTE =
  'Demonstration mode — data shown is sample content stored locally in your browser. Connect the FastAPI backend (VITE_API_BASE_URL) to enable live records.';

export class ApiError extends Error {
  constructor(message, status = 0, payload = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.payload = payload;
  }
}

function getErrorMessage(payload, status) {
  const detail = payload?.detail;

  if (typeof detail === 'string' && detail.trim()) return detail;

  if (Array.isArray(detail)) {
    const messages = detail.map((item) => {
      if (typeof item === 'string') return item;
      if (!item || typeof item !== 'object') return '';

      const location = Array.isArray(item.loc)
        ? item.loc.filter((part) => part !== 'body').join('.')
        : '';
      const message = typeof item.msg === 'string'
        ? item.msg
        : JSON.stringify(item);

      return [location, message].filter(Boolean).join(': ');
    }).filter(Boolean);

    if (messages.length) return messages.join('\n');
  }

  if (typeof payload?.message === 'string' && payload.message.trim()) {
    return payload.message;
  }

  if (detail && typeof detail === 'object') {
    return JSON.stringify(detail);
  }

  return `Request failed (${status})`;
}

function getStoredAccessToken() {
  try {
    const session = JSON.parse(
      window.localStorage.getItem(DEV_SESSION_KEY) || 'null'
    );
    return typeof session?.token === 'string' && session.token.trim()
      ? session.token
      : null;
  } catch {
    return null;
  }
}

function expireSession() {
  try {
    window.localStorage.removeItem(DEV_SESSION_KEY);
  } catch {
    // The in-memory auth state is still cleared by the event listener.
  }
  window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
}

/**
 * Central request helper.
 * @param {string} path  API path including the /api prefix, e.g. "/api/auth/login"
 * @param {{method?:string, body?:object, token?:string, headers?:object}} opts
 */
export async function apiRequest(path, { method = 'GET', body, token, headers } = {}) {
  if (USE_MOCK) {
    throw new ApiError(
      'Backend not connected. The frontend is running in demonstration mode.',
      0,
      { mock: true }
    );
  }

  let res;
  const accessToken = token || getStoredAccessToken();
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...headers,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new ApiError('Network error — could not reach the DBZ API.', 0, null);
  }

  let payload = null;
  const type = res.headers.get('content-type') || '';
  if (type.includes('application/json')) {
    try {
      payload = await res.json();
    } catch {
      payload = null;
    }
  }

  if (!res.ok) {
    if (res.status === 401) {
      expireSession();
      throw new ApiError(
        'Your session has expired or is no longer valid. Please sign in again.',
        res.status,
        payload
      );
    }

    const message = getErrorMessage(payload, res.status);
    throw new ApiError(message, res.status, payload);
  }

  return payload;
}

/**
 * GET /api/health — expected backend response:
 *   {"status":"ok","service":"DBZ Logistics API"}
 */
export async function healthCheck() {
  if (USE_MOCK) {
    return { status: 'mock', service: 'DBZ Frontend — demonstration mode', connected: false };
  }
  try {
    const data = await apiRequest('/api/health');
    return { ...data, connected: true };
  } catch (err) {
    return { status: 'unreachable', service: API_BASE_URL, connected: false, error: err.message };
  }
}
