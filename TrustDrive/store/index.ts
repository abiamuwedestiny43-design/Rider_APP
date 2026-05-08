import { create } from 'zustand';

// ─── Types ────────────────────────────────────────────────────────────────────

export type RideStatus =
  | 'idle'
  | 'searching'
  | 'matched'
  | 'arriving'
  | 'ontrip'
  | 'completed'
  | 'cancelled';

export type RideType = 'standard' | 'comfort' | 'xl' | 'executive';

export type PaymentMethod =
  | 'cash'
  | 'card'
  | 'opay'
  | 'palmpay'
  | 'transfer'
  | 'ussd';

export interface Location {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
}

export interface Driver {
  id: string;
  name: string;
  phone: string;
  rating: number;
  vehicle: string;
  plate: string;
  avatar?: string;
  eta: number; // minutes
}

export interface Ride {
  id: string;
  status: RideStatus;
  type: RideType;
  pickup: Location | null;
  destination: Location | null;
  driver: Driver | null;
  fare: number; // NGN
  distance: number; // km
  duration: number; // minutes
  paymentMethod: PaymentMethod;
  createdAt: string;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  avatar?: string;
  rating: number;
  walletBalance: number; // NGN
  totalRides: number;
  isVerified: boolean;
}

// ─── Ride Store ───────────────────────────────────────────────────────────────

interface RideStore {
  currentRide: Ride | null;
  rideHistory: Ride[];
  selectedRideType: RideType;
  selectedPayment: PaymentMethod;
  pickup: Location | null;
  destination: Location | null;

  setPickup: (loc: Location) => void;
  setDestination: (loc: Location) => void;
  setRideType: (type: RideType) => void;
  setPayment: (method: PaymentMethod) => void;
  startRide: (ride: Ride) => void;
  updateRideStatus: (status: RideStatus) => void;
  completeRide: () => void;
  cancelRide: () => void;
  clearRide: () => void;
}

export const useRideStore = create<RideStore>((set, get) => ({
  currentRide: null,
  rideHistory: [],
  selectedRideType: 'standard',
  selectedPayment: 'cash',
  pickup: null,
  destination: null,

  setPickup: (loc) => set({ pickup: loc }),
  setDestination: (loc) => set({ destination: loc }),
  setRideType: (type) => set({ selectedRideType: type }),
  setPayment: (method) => set({ selectedPayment: method }),

  startRide: (ride) => set({ currentRide: ride }),

  updateRideStatus: (status) =>
    set((state) => ({
      currentRide: state.currentRide
        ? { ...state.currentRide, status }
        : null,
    })),

  completeRide: () =>
    set((state) => {
      if (!state.currentRide) return {};
      const completed = { ...state.currentRide, status: 'completed' as RideStatus };
      return {
        currentRide: null,
        rideHistory: [completed, ...state.rideHistory],
      };
    }),

  cancelRide: () =>
    set((state) => {
      if (!state.currentRide) return {};
      const cancelled = { ...state.currentRide, status: 'cancelled' as RideStatus };
      return {
        currentRide: null,
        rideHistory: [cancelled, ...state.rideHistory],
      };
    }),

  clearRide: () => set({ currentRide: null, pickup: null, destination: null }),
}));

// ─── Auth Store ───────────────────────────────────────────────────────────────

interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  token: string | null;

  setUser: (user: User) => void;
  setToken: (token: string) => void;
  updateWallet: (amount: number) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  token: null,

  setUser: (user) => set({ user, isAuthenticated: true }),
  setToken: (token) => set({ token }),

  updateWallet: (amount) =>
    set((state) => ({
      user: state.user
        ? { ...state.user, walletBalance: state.user.walletBalance + amount }
        : null,
    })),

  logout: () =>
    set({ user: null, isAuthenticated: false, token: null }),
}));

// ─── App Store (UI state) ─────────────────────────────────────────────────────

interface AppStore {
  activeMode: 'Rides' | 'Delivery';
  isSOSActive: boolean;
  setMode: (mode: 'Rides' | 'Delivery') => void;
  triggerSOS: () => void;
  dismissSOS: () => void;
}

export const useAppStore = create<AppStore>((set) => ({
  activeMode: 'Rides',
  isSOSActive: false,
  setMode: (mode) => set({ activeMode: mode }),
  triggerSOS: () => set({ isSOSActive: true }),
  dismissSOS: () => set({ isSOSActive: false }),
}));
