/**
 * TrustDrive API Service
 * Handles all HTTP calls to the TrustDrive backend
 */

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.trustdrive.ng/v1';

// ─── HTTP Helper ──────────────────────────────────────────────────────────────

async function request<T>(
  endpoint: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-App-Platform': 'mobile',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message ?? `HTTP ${res.status}`);
  }

  return res.json();
}

// ─── Auth API ─────────────────────────────────────────────────────────────────

export const AuthAPI = {
  /** Send OTP to Nigerian phone number */
  sendOTP: (phone: string) =>
    request<{ message: string; expires: number }>('/auth/otp/send', {
      method: 'POST',
      body: JSON.stringify({ phone, country: 'NG' }),
    }),

  /** Verify OTP code */
  verifyOTP: (phone: string, code: string) =>
    request<{ token: string; isNewUser: boolean }>('/auth/otp/verify', {
      method: 'POST',
      body: JSON.stringify({ phone, code }),
    }),

  /** Register new user */
  register: (data: {
    firstName: string;
    lastName: string;
    phone: string;
    email?: string;
    referral?: string;
  }) =>
    request<{ token: string; user: Record<string, unknown> }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  /** Get current user profile */
  getProfile: (token: string) =>
    request<Record<string, unknown>>('/auth/me', {}, token),
};

// ─── Rides API ────────────────────────────────────────────────────────────────

export const RidesAPI = {
  /** Estimate fare for a route */
  estimateFare: (
    pickup: { lat: number; lng: number },
    dest: { lat: number; lng: number },
    rideType: string,
    token: string
  ) =>
    request<{
      fare: number;
      distance: number;
      duration: number;
      surgeMultiplier: number;
    }>(
      '/rides/estimate',
      {
        method: 'POST',
        body: JSON.stringify({ pickup, destination: dest, rideType }),
      },
      token
    ),

  /** Book a ride */
  bookRide: (
    data: {
      pickupLat: number;
      pickupLng: number;
      pickupAddress: string;
      destLat: number;
      destLng: number;
      destAddress: string;
      rideType: string;
      paymentMethod: string;
    },
    token: string
  ) =>
    request<{ rideId: string; status: string; driver: Record<string, unknown> }>(
      '/rides/book',
      { method: 'POST', body: JSON.stringify(data) },
      token
    ),

  /** Get ride status */
  getRideStatus: (rideId: string, token: string) =>
    request<Record<string, unknown>>(`/rides/${rideId}/status`, {}, token),

  /** Cancel a ride */
  cancelRide: (rideId: string, reason: string, token: string) =>
    request<{ message: string; cancellationFee: number }>(
      `/rides/${rideId}/cancel`,
      { method: 'POST', body: JSON.stringify({ reason }) },
      token
    ),

  /** Rate a completed ride */
  rateRide: (rideId: string, rating: number, comment: string, token: string) =>
    request<{ message: string }>(
      `/rides/${rideId}/rate`,
      { method: 'POST', body: JSON.stringify({ rating, comment }) },
      token
    ),

  /** Get ride history */
  getHistory: (page = 1, token: string) =>
    request<{ rides: unknown[]; total: number; page: number }>(
      `/rides/history?page=${page}`,
      {},
      token
    ),
};

// ─── Location API ─────────────────────────────────────────────────────────────

export const LocationAPI = {
  /** Search Nigerian places */
  searchPlaces: (query: string, token: string) =>
    request<{ places: Array<{ id: string; name: string; address: string; lat: number; lng: number }> }>(
      `/location/search?q=${encodeURIComponent(query)}&country=NG`,
      {},
      token
    ),

  /** Get nearby drivers */
  getNearbyDrivers: (lat: number, lng: number, rideType: string, token: string) =>
    request<{ drivers: Array<{ id: string; lat: number; lng: number; eta: number }> }>(
      `/location/drivers?lat=${lat}&lng=${lng}&type=${rideType}`,
      {},
      token
    ),
};

// ─── Wallet API ───────────────────────────────────────────────────────────────

export const WalletAPI = {
  /** Get wallet balance */
  getBalance: (token: string) =>
    request<{ balance: number; currency: 'NGN' }>('/wallet/balance', {}, token),

  /** Top up wallet via Paystack */
  topUp: (amount: number, token: string) =>
    request<{ paymentUrl: string; reference: string }>(
      '/wallet/topup',
      { method: 'POST', body: JSON.stringify({ amount, currency: 'NGN' }) },
      token
    ),

  /** Get transaction history */
  getTransactions: (token: string) =>
    request<{ transactions: unknown[] }>('/wallet/transactions', {}, token),
};
