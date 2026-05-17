import { NIGERIA_STATES, NigeriaState, LGA, NIGERIA_MARKETS, Market, NIGERIA_COMMUNITIES, Community, NIGERIA_STREETS, Street } from '@/constants/NigeriaData';

type LocationType = 'LGA' | 'Community' | 'Street' | 'Market';

export type LocationResult = {
  type: LocationType;
  label: string;
  detail: string;
  state: string;
  coords: { lat: number; lng: number };
};

class NigeriaService {
  /**
   * Returns all supported states in Nigeria.
   */
  getStates(): NigeriaState[] {
    return NIGERIA_STATES;
  }

  private normalizeSearchText(text: string) {
    return text.trim().toLowerCase();
  }

  private matchesSearch(queryTerms: string[], candidate: string) {
    return queryTerms.every(term => candidate.includes(term));
  }

  /**
   * Searches for LGAs, communities, streets, and markets across all states.
   */
  searchLocations(query: string): LocationResult[] {
    const normalizedQuery = this.normalizeSearchText(query);
    if (!normalizedQuery) return [];

    const searchTerms = normalizedQuery.split(/\s+/);
    const matches = new Map<string, LocationResult>();

    const pushMatch = (item: LocationResult) => {
      const key = `${item.type}::${item.state}::${item.label}`;
      if (!matches.has(key)) {
        matches.set(key, item);
      }
    };

    NIGERIA_STATES.forEach(state => {
      state.lgas.forEach(lga => {
        const candidate = `${lga.name} ${state.name}`.toLowerCase();
        if (this.matchesSearch(searchTerms, candidate)) {
          pushMatch({
            type: 'LGA',
            label: lga.name,
            detail: `${state.name} State`,
            state: state.name,
            coords: { lat: lga.lat, lng: lga.lng }
          });
        }
      });
    });

    NIGERIA_COMMUNITIES.forEach(community => {
      const candidate = `${community.name} ${community.lga} ${community.state}`.toLowerCase();
      if (this.matchesSearch(searchTerms, candidate)) {
        pushMatch({
          type: 'Community',
          label: community.name,
          detail: `${community.lga}, ${community.state}`,
          state: community.state,
          coords: { lat: community.lat, lng: community.lng }
        });
      }
    });

    NIGERIA_STREETS.forEach(street => {
      const candidate = `${street.name} ${street.community} ${street.lga} ${street.state}`.toLowerCase();
      if (this.matchesSearch(searchTerms, candidate)) {
        pushMatch({
          type: 'Street',
          label: `${street.name}, ${street.community}`,
          detail: `${street.lga}, ${street.state}`,
          state: street.state,
          coords: { lat: street.lat, lng: street.lng }
        });
      }
    });

    NIGERIA_MARKETS.forEach(market => {
      const candidate = `${market.name} ${market.lga} ${market.state}`.toLowerCase();
      if (this.matchesSearch(searchTerms, candidate)) {
        pushMatch({
          type: 'Market',
          label: market.name,
          detail: `${market.lga}, ${market.state}`,
          state: market.state,
          coords: { lat: market.lat, lng: market.lng }
        });
      }
    });

    return Array.from(matches.values()).slice(0, 15);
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
