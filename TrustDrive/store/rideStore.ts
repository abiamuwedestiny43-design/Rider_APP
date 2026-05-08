import { create } from 'zustand';

export type ActiveRide = {
  driverName: string;
  vehicle: string;
  plate: string;
  otp: string;
  status: 'searching' | 'matched' | 'arriving' | 'ontrip';
  pickup: string;
  destination: string;
};

interface RideState {
  activeRide: ActiveRide | null;
  setActiveRide: (ride: ActiveRide | null) => void;
  updateStatus: (status: ActiveRide['status']) => void;
}

export const useRideStore = create<RideState>((set) => ({
  activeRide: null,
  setActiveRide: (ride) => set({ activeRide: ride }),
  updateStatus: (status) => set((state) => ({
    activeRide: state.activeRide ? { ...state.activeRide, status } : null
  })),
}));
