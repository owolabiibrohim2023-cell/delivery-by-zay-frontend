// ============================================================
// DBZ booking service.
// Mock mode creates clearly-labelled demonstration bookings stored in
// localStorage. The backend (POST /api/bookings) generates the real
// booking reference, saves it to PostgreSQL and emails the customer.
// ============================================================

import { apiRequest, USE_MOCK, MOCK_MODE_NOTE } from './api.js';
import { readSession } from './authService.js';
import { MOCK_BOOKINGS } from '../data/mock/mockData.js';
import { devStore } from '../data/mock/devStore.js';
import { generateRef } from '../utils/format.js';

export async function create(payload) {
  if (!USE_MOCK) {
    const sender = payload.sender || {};
    const receiver = payload.receiver || {};
    const pkg = payload.pkg || {};
    const weight = Number(pkg.weight);
    const quantity = Number(pkg.quantity || 1);

    if (!Number.isFinite(weight) || weight <= 0) {
      throw new Error('Weight must be a positive number.');
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new Error('Quantity must be a whole number of at least 1.');
    }

    const bookingPayload = {
      sender: {
        full_name: sender.full_name || sender.fullName || sender.name || '',
        email: sender.email || '',
        phone: sender.phone || '',
        pickup_address:
          sender.pickup_address || sender.pickupAddress || '',
        state: sender.state || '',
        country: sender.country || 'Nigeria',
      },

      receiver: {
        full_name: receiver.full_name || receiver.fullName || receiver.name || '',
        phone: receiver.phone || '',
        address: receiver.address || '',
        city: receiver.city || '',
        country: receiver.country || '',
      },

      pkg: {
        type: pkg.type || '',
        category: pkg.category || '',
        description: pkg.description || '',
        weight,
        quantity,
        dimensions: pkg.dimensions || '',
        method: pkg.method || '',
        deliveryOption:
          pkg.deliveryOption || pkg.delivery_option || '',
      },

      tracking_mode:
        payload.tracking_mode || payload.trackingMode || 'in_transit',
    };

    const session = readSession();

    return apiRequest('/api/bookings', {
      method: 'POST',
      body: bookingPayload,
      token: session?.token,
    });
  }

  // Development mock
  await new Promise((resolve) => setTimeout(resolve, 700));

  const booking = {
    id: `b-${Date.now().toString(36)}`,
    reference: generateRef('D3Z'),
    status: 'Pending Review',
    createdAt: new Date().toISOString(),
    customerEmail: payload.sender?.email || '',
    sender: payload.sender,
    receiver: payload.receiver,
    pkg: payload.pkg || payload.package,
    trackingMode: payload.trackingMode || 'in_transit',
    source: 'dev',
    demo: true,
    note: MOCK_MODE_NOTE,
  };

  devStore.push('bookings', booking);
  return booking;
}

export async function listMine(email) {
  if (!USE_MOCK) return apiRequest('/api/bookings/mine');
  const dev = devStore
    .get('bookings', [])
    .filter((b) => (email ? b.customerEmail === email : true))
    .map((b) => ({ ...b, source: 'dev' }));
  const sample = MOCK_BOOKINGS.filter((b) => (email ? b.customerEmail === email : true)).map((b) => ({
    ...b,
    source: 'sample',
  }));
  return [...dev, ...sample];
}

export async function adminList() {
  if (!USE_MOCK) return apiRequest('/api/admin/bookings');
  const dev = devStore.get('bookings', []).map((b) => ({ ...b, source: 'dev' }));
  const sample = MOCK_BOOKINGS.map((b) => ({ ...b, source: 'sample' }));
  return [...dev, ...sample];
}

export async function adminSetStatus(id, status, rejectionReason = '') {
  if (!USE_MOCK) {
    return apiRequest(`/api/admin/bookings/${encodeURIComponent(id)}/status`, {
      method: 'POST',
      body: { status, rejection_reason: rejectionReason },
    });
  }
  // --- development mock ---
  const dev = devStore.get('bookings', []).find((b) => b.id === id);
  if (!dev) {
    return { demoOnly: true, message: 'Sample bookings are read-only demonstration records.' };
  }
  return devStore.update('bookings', id, { status, rejectionReason });
}
