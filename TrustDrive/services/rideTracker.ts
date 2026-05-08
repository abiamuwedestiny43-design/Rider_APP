import { matchingService, Driver } from './matchingService';

export type Telemetry = {
  latitude: number;
  longitude: number;
  distanceToPickup: number; // in meters
  etaMinutes: number;
  speed: number; // km/h
  heading: number;
  isRecalculating?: boolean;
};

class RideTracker {
  private intervalId: NodeJS.Timeout | null = null;
  private onUpdate: ((coord: Coordinate) => void) | null = null;
  private interval: NodeJS.Timeout | null = null;
  private isTracking: boolean = false;

  /**
   * Starts simulated live telemetry broadcast for the assigned driver.
   * Emits updates every 3 seconds.
   */
  startTracking(pickup: Telemetry, onUpdate: (data: Telemetry) => void) {
    this.isTracking = true;
    console.log("RideTracker: Starting live telemetry broadcast...");

    const startLoc = { lat: 6.4500, lng: 3.5800 }; // 2km away
    const pickupLoc = { lat: 6.4589, lng: 3.6015 };
    let step = 0;
    const totalSteps = 20;

    this.interval = setInterval(() => {
      if (!this.isTracking) return;

      step++;
      const ratio = step / totalSteps;
      
      let currentLat = startLoc.lat + (pickupLoc.lat - startLoc.lat) * ratio;
      let currentLng = startLoc.lng + (pickupLoc.lng - startLoc.lng) * ratio;
      
      let speed = ratio < 1 ? 45 + Math.random() * 5 : 0;
      let isRecalculating = false;

      // Simulate Heavy Traffic (steps 5-8)
      if (step >= 5 && step <= 8) {
        speed = 5 + Math.random() * 5; // Slow down
      }

      // Simulate Wrong Turn (step 12)
      if (step === 12) {
        currentLat += 0.005; // Deviate
        isRecalculating = true;
      }

      // Simulate Speeding (step 15)
      if (step === 15) {
        speed = 95; // Exceed safety limit
      }

      const remainingDistance = Math.max(0, 2000 * (1 - ratio));
      const remainingEta = Math.ceil(remainingDistance / (speed * 10)); // Traffic-aware ETA

      onUpdate({
        latitude: currentLat,
        longitude: currentLng,
        distanceToPickup: remainingDistance,
        etaMinutes: remainingEta,
        speed: speed,
        heading: 45,
        isRecalculating: isRecalculating,
      });

      if (step >= totalSteps) {
        this.stopTracking();
      }
    }, 3000);
  }

  stopTracking() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.onUpdate = null;
    console.log("Ride Tracker Stopped.");
  }
}

export const rideTracker = new RideTracker();
