import { Alert } from 'react-native';

export type Driver = {
  id: string;
  name: string;
  vehicle: string;
  plate: string;
  rating: number;
  lat: number;
  lng: number;
};

export type RideRequest = {
  pickup: string;
  destination: string;
  fare: number;
  vehicle_type: 'bike' | 'car';
  timestamp: string;
};

class MatchingService {
  private isSearching = false;

  // Mock active captains in the area
  private activeCaptains: Driver[] = [
    { id: 'C_001', name: 'Emeka A.', vehicle: 'Toyota Corolla', plate: 'LSD 432 KT', rating: 4.9, lat: 6.4595, lng: 3.6020 },
    { id: 'C_002', name: 'Bola K.', vehicle: 'Hyundai Elantra', plate: 'IKJ 882 AG', rating: 4.7, lat: 6.4570, lng: 3.6010 },
    { id: 'C_003', name: 'Chidi O.', vehicle: 'Honda Civic', plate: 'YAB 112 LG', rating: 4.8, lat: 6.4620, lng: 3.6050 },
    { id: 'C_004', name: 'Suleiman M.', vehicle: 'Kia Rio', plate: 'ABJ 901 TV', rating: 4.5, lat: 6.4800, lng: 3.6200 }, // Far away
  ];

  /**
   * Haversine-style distance calculation (approximate in km)
   */
  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  /**
   * Simulates the Real-time matching engine logic with radius filtering.
   */
  async findDriver(request: RideRequest): Promise<Driver | null> {
    if (this.isSearching) return null;
    this.isSearching = true;

    // User's starting location (Victoria Island, Lagos)
    const userLoc = { lat: 6.4589, lng: 3.6015 };

    console.log('Matching Engine: Initiating 3km radius search for Captains...');

    return new Promise((resolve) => {
      setTimeout(() => {
        // 1. Filter captains within 3km radius
        const nearby = this.activeCaptains.filter(c => {
          const dist = this.calculateDistance(userLoc.lat, userLoc.lng, c.lat, c.lng);
          return dist < 3.0; // 3km radius
        });

        // 2. Sort by distance (asc) and rating (desc) to ensure "Trust"
        const sorted = nearby.sort((a, b) => {
          const distA = this.calculateDistance(userLoc.lat, userLoc.lng, a.lat, a.lng);
          const distB = this.calculateDistance(userLoc.lat, userLoc.lng, b.lat, b.lng);
          
          if (distA !== distB) return distA - distB;
          return b.rating - a.rating; // Higher rating first if distance is tied
        });

        this.isSearching = false;
        const matched = sorted.length > 0 ? sorted[0] : null;
        
        if (matched) {
          console.log(`Matching Engine: Best match found: ${matched.name} (${this.calculateDistance(userLoc.lat, userLoc.lng, matched.lat, matched.lng).toFixed(2)}km away)`);
        } else {
          console.log('Matching Engine: No drivers found in radius.');
        }

        resolve(matched);
      }, 4000);
    });
  }

  /**
   * Calculates real-time fare estimation based on distance and vehicle type.
   */
  calculateFare(distanceKm: number, vehicleType: 'bike' | 'car'): number {
    const BASE_FARE = vehicleType === 'bike' ? 200 : 500;
    const PER_KM_RATE = vehicleType === 'bike' ? 100 : 200;
    
    return Math.round(BASE_FARE + (distanceKm * PER_KM_RATE));
  }

  /**
   * Calculates real-time ETA based on driver distance.
   */
  calculateETA(driver: Driver, userLocation: { lat: number; lng: number }): number {
    // Basic "Crow-fly" distance calculation for simulation
    const distance = Math.sqrt(
      Math.pow(driver.lat - userLocation.lat, 2) + 
      Math.pow(driver.lng - userLocation.lng, 2)
    );
    
    // Assume 1 degree is roughly 111km and average speed is 30km/h
    const minutes = Math.ceil(distance * 111 * 2); 
    return Math.max(2, minutes); // Minimum 2 min
  }

  /**
   * Safety check: Validates if the matching engine is still active.
   */
  async cancelRequest() {
    this.isSearching = false;
    console.log('Matching Engine: Request cancelled by user.');
  }
}

export const matchingService = new MatchingService();
