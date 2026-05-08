export type RouteInfo = {
  distance: string;
  duration: string;
  points: string; // Polyline string simulation
};

class LocationService {
  /**
   * Simulates Google Directions API.
   * Calculates the fastest route and returns distance/duration.
   */
  async getDirections(origin: string, destination: string): Promise<RouteInfo> {
    console.log(`Google Directions API: Calculating route from ${origin} to ${destination}...`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          distance: "8.4 km",
          duration: "18 mins",
          points: "a~lE_`|u@..", // Mock polyline
        });
      }, 1500);
    });
  }

  /**
   * Simulates Google Distance Matrix API.
   * Computes precise ETAs for multiple points.
   */
  async getDistanceMatrix(origins: string[], destinations: string[]): Promise<any> {
    console.log(`Google Distance Matrix API: Computing ETAs for ${origins.length} points...`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          rows: [{
            elements: [{
              status: "OK",
              duration: { text: "4 mins", value: 240 },
              distance: { text: "1.2 km", value: 1200 }
            }]
          }]
        });
      }, 1000);
    });
  }

  /**
   * Simulates Google Snap to Roads API.
   * Ensures GPS matches road geometry.
   */
  async snapToRoads(coordinates: { lat: number; lng: number }[]): Promise<any> {
    // console.log(`Google Snap to Roads API: Snapping ${coordinates.length} points...`);
    return coordinates.map(c => ({
      originalIndex: 0,
      placeId: "ChIJ...",
      location: { latitude: c.lat, longitude: c.lng }
    }));
  }

  /**
   * Simulates Google Geocoding API (Reverse Geocoding).
   * Converts GPS coordinates into a human-readable street name.
   */
  async reverseGeocode(lat: number, lng: number): Promise<string> {
    console.log(`Google Geocoding API: Reverse geocoding ${lat}, ${lng}...`);
    
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mocking a realistic Nigerian address for the coordinates
        if (lat === 6.4589 && lng === 3.6015) {
          resolve("15 Admiralty Way, Lekki Phase 1, Lagos");
        } else {
          resolve("22 Herbert Macaulay Way, Yaba, Lagos");
        }
      }, 1200);
    });
  }
}

export const locationService = new LocationService();
