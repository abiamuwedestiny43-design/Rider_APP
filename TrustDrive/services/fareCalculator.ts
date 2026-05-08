/**
 * TrustDrive – Fare Calculator Utility
 * Calculates ride fares in Nigerian Naira (₦)
 */

import { FareConfig } from '@/constants/Colors';

export type RideType = 'standard' | 'comfort' | 'xl' | 'executive';

const RIDE_MULTIPLIERS: Record<RideType, number> = {
  standard: 1.0,
  comfort: 1.5,
  xl: 2.0,
  executive: 3.2,
};

export interface FareBreakdown {
  baseFare: number;
  distanceFare: number;
  timeFare: number;
  bookingFee: number;
  surgeMultiplier: number;
  subtotal: number;
  total: number;
  driverEarning: number;
  platformFee: number;
  currency: 'NGN';
  formatted: string;
}

/**
 * Calculate fare for a TrustDrive ride
 */
export function calculateFare(
  distanceKm: number,
  durationMinutes: number,
  rideType: RideType = 'standard',
  isSurge = false
): FareBreakdown {
  const multiplier = RIDE_MULTIPLIERS[rideType];
  const surge = isSurge ? FareConfig.surgeMultiplier : 1.0;

  const baseFare = FareConfig.baseFare * multiplier;
  const distanceFare = distanceKm * FareConfig.perKm * multiplier;
  const timeFare = durationMinutes * FareConfig.perMinute * multiplier;
  const bookingFee = FareConfig.bookingFee;

  const subtotal = baseFare + distanceFare + timeFare + bookingFee;
  const total = Math.max(
    Math.round(subtotal * surge),
    FareConfig.minimumFare
  );

  const driverEarning = Math.round(total * FareConfig.driverCommission);
  const platformFee = total - driverEarning;

  return {
    baseFare,
    distanceFare,
    timeFare,
    bookingFee,
    surgeMultiplier: surge,
    subtotal,
    total,
    driverEarning,
    platformFee,
    currency: 'NGN',
    formatted: `₦${total.toLocaleString('en-NG')}`,
  };
}

/**
 * Format Nigerian Naira amount
 */
export function formatNGN(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

/**
 * Estimate distance between two coordinates (Haversine formula)
 */
export function estimateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return parseFloat((R * c).toFixed(2));
}
