
import { apiRequest, USE_MOCK } from './api.js';
import {
  devStore,
  DEV_SESSION_KEY,
  DEV_ACCOUNTS,
  readDevUsers,
  writeDevUsers,
} from '../data/mock/devStore.js';

function seedDevUsers() {
  let users = readDevUsers();

  if (!users.length) {
    users = DEV_ACCOUNTS.map(({ password, ...rest }) => ({
      ...rest,
      password,
    }));
    writeDevUsers(users);
  }

  return users;
}

// Preserve the JWT token for real backend sessions.
function saveSession(user, token = null) {
  const session = {
    id: user.id,
    name: user.full_name || user.name || '',
    email: user.email,
    phone: user.phone || '',
    role: user.role || 'customer',
    token,
    issuedAt: new Date().toISOString(),
    mock: USE_MOCK,
  };

  try {
    window.localStorage.setItem(
      DEV_SESSION_KEY,
      JSON.stringify(session)
    );
  } catch {
    /* ignore */
  }

  return session;
}

export function readSession() {
  try {
    return JSON.parse(
      window.localStorage.getItem(DEV_SESSION_KEY)
    ) || null;
  } catch {
    return null;
  }
}

function clearSession() {
  try {
    window.localStorage.removeItem(DEV_SESSION_KEY);
  } catch {
    /* ignore */
  }
}

const publicUser = ({ password, ...safe }) => safe;

export async function register({ name, full_name, email, phone, password }) {
  const fullName = full_name || name;

  if (!USE_MOCK) {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: {
        full_name: fullName,
        email,
        phone: phone || null,
        password,
      },
    });

    return data;
  }

  // Development-only mock registration.
  const users = seedDevUsers();
  const normalized = String(email).toLowerCase().trim();

  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    throw new Error('An account with this email already exists.');
  }

  const user = {
    id: `u-${Date.now().toString(36)}`,
    name: fullName,
    email: normalized,
    phone: phone || '',
    city: '',
    role: 'customer',
    password,
  };

  users.push(user);
  writeDevUsers(users);

  devStore.push('dev_registered', {
    id: user.id,
    email: normalized,
    at: new Date().toISOString(),
  });

  return publicUser(user);
}

export async function login({ email, password }) {
  if (!USE_MOCK) {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });

    if (typeof data?.access_token !== 'string' || !data.access_token.trim()) {
      throw new Error('The API did not return an access token. Please try again.');
    }

    saveSession(data.user, data.access_token);
    return data.user;
  }

  const users = seedDevUsers();
  const normalized = String(email).toLowerCase().trim();
  const user = users.find((u) => u.email.toLowerCase() === normalized);

  if (!user || user.password !== password) {
    throw new Error('Invalid email or password.');
  }

  return publicUser(saveSession(user));
}

export async function verifyEmail({ email, code }) {
  if (USE_MOCK) {
    throw new Error('Email verification requires a connection to the DBZ API.');
  }

  const data = await apiRequest('/api/auth/verify-email', {
    method: 'POST',
    body: { email, code },
  });

  if (typeof data?.access_token !== 'string' || !data.access_token.trim()) {
    throw new Error('The API did not return an access token. Please try again.');
  }

  saveSession(data.user, data.access_token);
  return data.user;
}

export async function resendVerification(email) {
  if (USE_MOCK) {
    throw new Error('Resending verification codes requires a connection to the DBZ API.');
  }

  return apiRequest('/api/auth/resend-verification', {
    method: 'POST',
    body: { email },
  });
}

export function logout() {
  clearSession();
}

export async function me() {
  if (!USE_MOCK) {
    const session = readSession();

    if (!session?.token) {
      throw new Error('No authentication token. Please log in again.');
    }

    return apiRequest('/api/auth/me', {
      token: session.token,
    });
  }

  return readSession();
}

export async function forgotPassword(email) {
  if (!USE_MOCK) {
    return apiRequest('/api/auth/forgot-password', {
      method: 'POST',
      body: { email },
    });
  }

  return {
    ok: true,
    message: 'Demonstration mode — password reset is not connected.',
  };
}

export async function resetPassword({ token, password }) {
  if (!USE_MOCK) {
    return apiRequest('/api/auth/reset-password', {
      method: 'POST',
      body: { token, password },
    });
  }

  return {
    ok: true,
    message: 'Demonstration mode — password reset is not connected.',
  };
}

export async function updateProfile(patch) {
  if (!USE_MOCK) {
    const session = readSession();

    return apiRequest('/api/auth/me', {
      method: 'PATCH',
      body: patch,
      token: session?.token,
    });
  }

  const session = readSession();
  if (!session) throw new Error('Not signed in.');

  const users = readDevUsers();
  const idx = users.findIndex(
    (u) => u.email.toLowerCase() === session.email.toLowerCase()
  );

  if (idx >= 0) {
    users[idx] = { ...users[idx], ...patch };
    writeDevUsers(users);
  }

  const updated = { ...session, ...patch };
  saveSession(updated);

  return updated;
}

export async function changePassword({ currentPassword, newPassword }) {
  if (!USE_MOCK) {
    const session = readSession();

    return apiRequest('/api/auth/change-password', {
      method: 'POST',
      body: {
        current_password: currentPassword,
        new_password: newPassword,
      },
      token: session?.token,
    });
  }

  const session = readSession();
  const users = readDevUsers();

  const idx = users.findIndex(
    (u) => u.email.toLowerCase() === (session?.email || '').toLowerCase()
  );

  if (idx < 0) throw new Error('Not signed in.');
  if (users[idx].password !== currentPassword) {
    throw new Error('Current password is incorrect.');
  }

  users[idx].password = newPassword;
  writeDevUsers(users);

  return { ok: true, message: 'Password updated.' };
}

export { DEV_ACCOUNTS };
