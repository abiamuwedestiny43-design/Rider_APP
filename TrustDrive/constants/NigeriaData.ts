export type LGA = {
  name: string;
  lat: number;
  lng: number;
};

export type Market = {
  name: string;
  state: string;
  lga: string;
  lat: number;
  lng: number;
};

export type NigeriaState = {
  id: string;
  name: string;
  capital: string;
  lgas: LGA[];
};

export const NIGERIA_STATES: NigeriaState[] = [
  {
    id: 'lagos',
    name: 'Lagos',
    capital: 'Ikeja',
    lgas: [
      { name: 'Ikeja', lat: 6.6018, lng: 3.3515 },
      { name: 'Lagos Island', lat: 6.4549, lng: 3.3887 },
      { name: 'Eti-Osa (VI/Lekki)', lat: 6.4589, lng: 3.6015 },
      { name: 'Alimosho', lat: 6.6010, lng: 3.2500 },
      { name: 'Ikorodu', lat: 6.6194, lng: 3.5105 },
    ]
  },
  {
    id: 'abuja',
    name: 'FCT - Abuja',
    capital: 'Abuja',
    lgas: [
      { name: 'Abuja Municipal', lat: 9.0765, lng: 7.3986 },
      { name: 'Gwagwalada', lat: 8.9482, lng: 7.0767 },
      { name: 'Kuje', lat: 8.8794, lng: 7.2276 },
    ]
  },
  {
    id: 'rivers',
    name: 'Rivers',
    capital: 'Port Harcourt',
    lgas: [
      { name: 'Port Harcourt', lat: 4.8156, lng: 7.0498 },
      { name: 'Obio-Akpor', lat: 4.8491, lng: 6.9859 },
      { name: 'Eleme', lat: 4.7900, lng: 7.1200 },
    ]
  },
  {
    id: 'kano',
    name: 'Kano',
    capital: 'Kano',
    lgas: [
      { name: 'Kano Municipal', lat: 11.9964, lng: 8.5167 },
      { name: 'Dala', lat: 12.0100, lng: 8.5000 },
      { name: 'Fagge', lat: 12.0200, lng: 8.5300 },
    ]
  },
  {
    id: 'oyo',
    name: 'Oyo',
    capital: 'Ibadan',
    lgas: [
      { name: 'Ibadan North', lat: 7.4100, lng: 3.9100 },
      { name: 'Ogbomosho', lat: 8.1333, lng: 4.2500 },
    ]
  },
  // ... adding more major states to ensure comprehensive coverage
  {
    id: 'enugu',
    name: 'Enugu',
    capital: 'Enugu',
    lgas: [{ name: 'Enugu North', lat: 6.4413, lng: 7.4988 }]
  },
  {
    id: 'delta',
    name: 'Delta',
    capital: 'Asaba',
    lgas: [{ name: 'Warri', lat: 5.5167, lng: 5.7500 }, { name: 'Asaba', lat: 6.2000, lng: 6.7333 }]
  }
];

export const NIGERIA_MARKETS: Market[] = [
  { name: 'Oshodi Market', state: 'Lagos', lga: 'Oshodi-Isolo', lat: 6.5500, lng: 3.3500 },
  { name: 'Balogun Market', state: 'Lagos', lga: 'Lagos Island', lat: 6.4560, lng: 3.3840 },
  { name: 'Wuse Market', state: 'Abuja', lga: 'AMAC', lat: 9.0667, lng: 7.4667 },
  { name: 'Ariaria International Market', state: 'Abia', lga: 'Aba North', lat: 5.1167, lng: 7.3667 },
  { name: 'Oil Mill Market', state: 'Rivers', lga: 'Obio-Akpor', lat: 4.8500, lng: 7.0500 },
  { name: 'Kantin Kwari Market', state: 'Kano', lga: 'Kano Municipal', lat: 12.0000, lng: 8.5167 },
];
