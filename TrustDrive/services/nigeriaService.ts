import { NIGERIA_STATES, NigeriaState, LGA, NIGERIA_MARKETS, Market } from '@/constants/NigeriaData';

class NigeriaService {
  /**
   * Returns all supported states in Nigeria.
   */
  getStates(): NigeriaState[] {
    return NIGERIA_STATES;
  }

  /**
   * Searches for LGAs or cities across all states.
   */
  searchCities(query: string): { state: string, city: LGA }[] {
    const results: { state: string, city: LGA }[] = [];
    const lowerQuery = query.toLowerCase();

    NIGERIA_STATES.forEach(state => {
      state.lgas.forEach(lga => {
        if (lga.name.toLowerCase().includes(lowerQuery)) {
          results.push({ state: state.name, city: lga });
        }
      });
    });

    return results.slice(0, 10); // Limit to top 10 results
  }

  /**
   * Searches for markets (Iya Oloja integration).
   */
  searchMarkets(query: string): Market[] {
    const lowerQuery = query.toLowerCase();
    return NIGERIA_MARKETS.filter(m => 
      m.name.toLowerCase().includes(lowerQuery) || 
      m.state.toLowerCase().includes(lowerQuery)
    ).slice(0, 5);
  }

  /**
   * Returns a list of the most visited markets in Nigeria.
   */
  getPopularMarkets(): Market[] {
    return NIGERIA_MARKETS.slice(0, 3);
  }

  /**
   * Gets the coordinates for a specific LGA.
   */
  getCityCoords(stateId: string, cityName: string): { lat: number, lng: number } | null {
    const state = NIGERIA_STATES.find(s => s.id === stateId);
    if (!state) return null;

    const city = state.lgas.find(c => c.name === cityName);
    return city ? { lat: city.lat, lng: city.lng } : null;
  }
}

export const nigeriaService = new NigeriaService();
