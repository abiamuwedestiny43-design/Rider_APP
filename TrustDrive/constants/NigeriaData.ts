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

export type Community = {
  name: string;
  state: string;
  lga: string;
  lat: number;
  lng: number;
};

export type Street = {
  name: string;
  state: string;
  lga: string;
  community: string;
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
    id: 'abia',
    name: 'Abia',
    capital: 'Umuahia',
    lgas: [
      { name: 'Aba North', lat: 5.1179, lng: 7.3669 },
      { name: 'Umuahia North', lat: 5.5340, lng: 7.4860 },
    ],
  },
  {
    id: 'adamawa',
    name: 'Adamawa',
    capital: 'Yola',
    lgas: [
      { name: 'Yola North', lat: 9.2103, lng: 12.4538 },
      { name: 'Yola South', lat: 9.2190, lng: 12.4768 },
    ],
  },
  {
    id: 'akwa-ibom',
    name: 'Akwa Ibom',
    capital: 'Uyo',
    lgas: [
      { name: 'Uyo', lat: 5.0504, lng: 7.9223 },
      { name: 'Eket', lat: 4.6390, lng: 7.9267 },
    ],
  },
  {
    id: 'anambra',
    name: 'Anambra',
    capital: 'Awka',
    lgas: [
      { name: 'Awka South', lat: 6.2100, lng: 7.0700 },
      { name: 'Onitsha North', lat: 6.1475, lng: 6.7904 },
    ],
  },
  {
    id: 'bauchi',
    name: 'Bauchi',
    capital: 'Bauchi',
    lgas: [
      { name: 'Bauchi', lat: 10.3100, lng: 9.8433 },
      { name: 'Azare', lat: 11.6800, lng: 10.1900 },
    ],
  },
  {
    id: 'bayelsa',
    name: 'Bayelsa',
    capital: 'Yenagoa',
    lgas: [
      { name: 'Yenagoa', lat: 4.9261, lng: 6.2649 },
      { name: 'Amassoma', lat: 4.8498, lng: 6.1200 },
    ],
  },
  {
    id: 'benue',
    name: 'Benue',
    capital: 'Makurdi',
    lgas: [
      { name: 'Makurdi', lat: 7.7394, lng: 8.5380 },
      { name: 'Gboko', lat: 7.3439, lng: 8.1208 },
    ],
  },
  {
    id: 'borno',
    name: 'Borno',
    capital: 'Maiduguri',
    lgas: [
      { name: 'Maiduguri', lat: 11.8333, lng: 13.1500 },
      { name: 'Bama', lat: 11.1268, lng: 13.6833 },
    ],
  },
  {
    id: 'cross-river',
    name: 'Cross River',
    capital: 'Calabar',
    lgas: [
      { name: 'Calabar Municipal', lat: 4.9520, lng: 8.3319 },
      { name: 'Ogoja', lat: 6.6650, lng: 8.7300 },
    ],
  },
  {
    id: 'delta',
    name: 'Delta',
    capital: 'Asaba',
    lgas: [
      { name: 'Asaba', lat: 6.2000, lng: 6.7333 },
      { name: 'Warri', lat: 5.5167, lng: 5.7500 },
    ],
  },
  {
    id: 'ebonyi',
    name: 'Ebonyi',
    capital: 'Abakaliki',
    lgas: [
      { name: 'Abakaliki', lat: 6.3494, lng: 8.1140 },
      { name: 'Onicha', lat: 6.3600, lng: 8.2800 },
    ],
  },
  {
    id: 'edo',
    name: 'Edo',
    capital: 'Benin City',
    lgas: [
      { name: 'Oredo', lat: 6.3392, lng: 5.6254 },
      { name: 'Ikpoba-Okha', lat: 6.3619, lng: 5.6088 },
    ],
  },
  {
    id: 'ekiti',
    name: 'Ekiti',
    capital: 'Ado Ekiti',
    lgas: [
      { name: 'Ado Ekiti', lat: 7.6232, lng: 5.2207 },
      { name: 'Ikere-Ekiti', lat: 7.6467, lng: 5.2133 },
    ],
  },
  {
    id: 'enugu',
    name: 'Enugu',
    capital: 'Enugu',
    lgas: [
      { name: 'Enugu North', lat: 6.4413, lng: 7.4988 },
      { name: 'Nsukka', lat: 6.8667, lng: 7.3833 },
    ],
  },
  {
    id: 'gombe',
    name: 'Gombe',
    capital: 'Gombe',
    lgas: [
      { name: 'Gombe', lat: 10.2896, lng: 11.1676 },
      { name: 'Kaltungo', lat: 9.5400, lng: 11.1828 },
    ],
  },
  {
    id: 'imo',
    name: 'Imo',
    capital: 'Owerri',
    lgas: [
      { name: 'Owerri Municipal', lat: 5.4833, lng: 7.0333 },
      { name: 'Orlu', lat: 5.7833, lng: 7.0333 },
    ],
  },
  {
    id: 'jigawa',
    name: 'Jigawa',
    capital: 'Dutse',
    lgas: [
      { name: 'Dutse', lat: 11.7556, lng: 9.3597 },
      { name: 'Hadejia', lat: 12.4538, lng: 10.0430 },
    ],
  },
  {
    id: 'kaduna',
    name: 'Kaduna',
    capital: 'Kaduna',
    lgas: [
      { name: 'Kaduna North', lat: 10.5510, lng: 7.4440 },
      { name: 'Zaria', lat: 11.0776, lng: 7.6992 },
    ],
  },
  {
    id: 'kano',
    name: 'Kano',
    capital: 'Kano',
    lgas: [
      { name: 'Kano Municipal', lat: 11.9964, lng: 8.5167 },
      { name: 'Dala', lat: 12.0100, lng: 8.5000 },
    ],
  },
  {
    id: 'katsina',
    name: 'Katsina',
    capital: 'Katsina',
    lgas: [
      { name: 'Katsina', lat: 12.9900, lng: 7.6000 },
      { name: 'Daura', lat: 12.4640, lng: 7.2920 },
    ],
  },
  {
    id: 'kebbi',
    name: 'Kebbi',
    capital: 'Birnin Kebbi',
    lgas: [
      { name: 'Birnin Kebbi', lat: 12.4535, lng: 4.1978 },
      { name: 'Argungu', lat: 12.8183, lng: 4.4278 },
    ],
  },
  {
    id: 'kogi',
    name: 'Kogi',
    capital: 'Lokoja',
    lgas: [
      { name: 'Lokoja', lat: 7.8022, lng: 6.7338 },
      { name: 'Idah', lat: 7.1333, lng: 6.7333 },
    ],
  },
  {
    id: 'kwara',
    name: 'Kwara',
    capital: 'Ilorin',
    lgas: [
      { name: 'Ilorin West', lat: 8.5000, lng: 4.5500 },
      { name: 'Offa', lat: 8.1500, lng: 4.9833 },
    ],
  },
  {
    id: 'lagos',
    name: 'Lagos',
    capital: 'Ikeja',
    lgas: [
      { name: 'Ikeja', lat: 6.6018, lng: 3.3515 },
      { name: 'Lagos Island', lat: 6.4549, lng: 3.3887 },
      { name: 'Eti-Osa', lat: 6.4567, lng: 3.6015 },
    ],
  },
  {
    id: 'nasarawa',
    name: 'Nasarawa',
    capital: 'Lafia',
    lgas: [
      { name: 'Lafia', lat: 8.4960, lng: 8.5166 },
      { name: 'Akwanga', lat: 8.7127, lng: 8.5331 },
    ],
  },
  {
    id: 'niger',
    name: 'Niger',
    capital: 'Minna',
    lgas: [
      { name: 'Minna', lat: 9.6136, lng: 6.5564 },
      { name: 'Kontagora', lat: 9.9200, lng: 6.6200 },
    ],
  },
  {
    id: 'ogun',
    name: 'Ogun',
    capital: 'Abeokuta',
    lgas: [
      { name: 'Abeokuta North', lat: 7.1600, lng: 3.3500 },
      { name: 'Ijebu Ode', lat: 6.8167, lng: 3.9167 },
    ],
  },
  {
    id: 'ondo',
    name: 'Ondo',
    capital: 'Akure',
    lgas: [
      { name: 'Akure South', lat: 7.2578, lng: 5.1929 },
      { name: 'Owo', lat: 7.1967, lng: 5.5885 },
    ],
  },
  {
    id: 'osun',
    name: 'Osun',
    capital: 'Osogbo',
    lgas: [
      { name: 'Osogbo', lat: 7.7667, lng: 4.5667 },
      { name: 'Ilesa', lat: 7.6250, lng: 4.7250 },
    ],
  },
  {
    id: 'oyo',
    name: 'Oyo',
    capital: 'Ibadan',
    lgas: [
      { name: 'Ibadan North', lat: 7.4100, lng: 3.9100 },
      { name: 'Ogbomosho', lat: 8.1333, lng: 4.2500 },
    ],
  },
  {
    id: 'plateau',
    name: 'Plateau',
    capital: 'Jos',
    lgas: [
      { name: 'Jos North', lat: 9.9333, lng: 8.8833 },
      { name: 'Bukuru', lat: 9.9000, lng: 8.8667 },
    ],
  },
  {
    id: 'rivers',
    name: 'Rivers',
    capital: 'Port Harcourt',
    lgas: [
      { name: 'Port Harcourt', lat: 4.8156, lng: 7.0498 },
      { name: 'Obio-Akpor', lat: 4.8491, lng: 6.9859 },
    ],
  },
  {
    id: 'sokoto',
    name: 'Sokoto',
    capital: 'Sokoto',
    lgas: [
      { name: 'Sokoto North', lat: 13.0657, lng: 5.2394 },
      { name: 'Wurno', lat: 12.7772, lng: 4.8028 },
    ],
  },
  {
    id: 'taraba',
    name: 'Taraba',
    capital: 'Jalingo',
    lgas: [
      { name: 'Jalingo', lat: 8.8924, lng: 11.3632 },
      { name: 'Wukari', lat: 7.8700, lng: 9.7800 },
    ],
  },
  {
    id: 'yobe',
    name: 'Yobe',
    capital: 'Damaturu',
    lgas: [
      { name: 'Damaturu', lat: 11.7477, lng: 11.9660 },
      { name: 'Potiskum', lat: 11.7136, lng: 11.0792 },
    ],
  },
  {
    id: 'zamfara',
    name: 'Zamfara',
    capital: 'Gusau',
    lgas: [
      { name: 'Gusau', lat: 12.1711, lng: 6.6617 },
      { name: 'Talata Mafara', lat: 12.3467, lng: 6.3878 },
    ],
  },
  {
    id: 'fct-abuja',
    name: 'FCT - Abuja',
    capital: 'Abuja',
    lgas: [
      { name: 'Abuja Municipal', lat: 9.0765, lng: 7.3986 },
      { name: 'Gwagwalada', lat: 8.9482, lng: 7.0767 },
      { name: 'Kuje', lat: 8.8794, lng: 7.2276 },
    ],
  },
];

export const NIGERIA_COMMUNITIES: Community[] = [
  { name: 'Lekki Phase 1', state: 'Lagos', lga: 'Eti-Osa', lat: 6.4607, lng: 3.6001 },
  { name: 'Ikeja GRA', state: 'Lagos', lga: 'Ikeja', lat: 6.5966, lng: 3.3379 },
  { name: 'Yaba', state: 'Lagos', lga: 'Lagos Mainland', lat: 6.5079, lng: 3.3792 },
  { name: 'Maitama', state: 'FCT - Abuja', lga: 'Abuja Municipal', lat: 9.0768, lng: 7.4701 },
  { name: 'Wuse', state: 'FCT - Abuja', lga: 'Abuja Municipal', lat: 9.0743, lng: 7.4912 },
  { name: 'Asokoro', state: 'FCT - Abuja', lga: 'Abuja Municipal', lat: 9.0667, lng: 7.4747 },
  { name: 'GRA Phase 2', state: 'Rivers', lga: 'Port Harcourt', lat: 4.8150, lng: 7.0420 },
  { name: 'Independence Layout', state: 'Enugu', lga: 'Enugu South', lat: 6.4619, lng: 7.5008 },
  { name: 'GRA Enugu', state: 'Enugu', lga: 'Enugu South', lat: 6.4493, lng: 7.4817 },
  { name: 'Bodija', state: 'Oyo', lga: 'Ibadan North', lat: 7.4400, lng: 3.8889 },
  { name: 'Challenge', state: 'Oyo', lga: 'Ibadan North', lat: 7.4348, lng: 3.9022 },
  { name: 'Sabon Gari', state: 'Kano', lga: 'Kano Municipal', lat: 12.0015, lng: 8.5244 },
  { name: 'Barnawa', state: 'Kaduna', lga: 'Kaduna North', lat: 10.5315, lng: 7.4200 },
  { name: 'GRA Phase 1', state: 'Delta', lga: 'Asaba', lat: 6.2055, lng: 6.7436 },
  { name: 'Ikpoba Hill', state: 'Edo', lga: 'Ikpoba-Okha', lat: 6.3636, lng: 5.6130 },
  { name: 'Akure Central', state: 'Ondo', lga: 'Akure South', lat: 7.2500, lng: 5.2000 },
  { name: 'Osogbo GRA', state: 'Osun', lga: 'Osogbo', lat: 7.7771, lng: 4.5711 },
  { name: 'Lafia GRA', state: 'Nasarawa', lga: 'Lafia', lat: 8.4972, lng: 8.5164 },
  { name: 'Minna North', state: 'Niger', lga: 'Minna', lat: 9.6170, lng: 6.5541 },
  { name: 'Uyo Town', state: 'Akwa Ibom', lga: 'Uyo', lat: 5.0494, lng: 7.9134 },
  { name: 'Calabar Marina', state: 'Cross River', lga: 'Calabar Municipal', lat: 4.9480, lng: 8.3432 },
  { name: 'Abakaliki Town', state: 'Ebonyi', lga: 'Abakaliki', lat: 6.3330, lng: 8.1036 },
  { name: 'Gusau Central', state: 'Zamfara', lga: 'Gusau', lat: 12.1711, lng: 6.6617 },
  { name: 'Damaturu Township', state: 'Yobe', lga: 'Damaturu', lat: 11.7477, lng: 11.9660 },
  { name: 'Jalingo Main', state: 'Taraba', lga: 'Jalingo', lat: 8.8895, lng: 11.3560 },
  { name: 'Katsina GRA', state: 'Katsina', lga: 'Katsina', lat: 12.9872, lng: 7.6010 },
  { name: 'Umuahia GRA', state: 'Abia', lga: 'Umuahia North', lat: 5.5360, lng: 7.4865 },
  { name: 'Owerri GRA', state: 'Imo', lga: 'Owerri Municipal', lat: 5.4762, lng: 7.0253 },
  { name: 'Gombe GRA', state: 'Gombe', lga: 'Gombe', lat: 10.2833, lng: 11.1675 },
  { name: 'Bauchi GRA', state: 'Bauchi', lga: 'Bauchi', lat: 10.3167, lng: 9.8417 },
  { name: 'Kano GRA', state: 'Kano', lga: 'Kano Municipal', lat: 11.9980, lng: 8.5071 },
  { name: 'Abeokuta GRA', state: 'Ogun', lga: 'Abeokuta North', lat: 7.1700, lng: 3.3500 },
  { name: 'Gwagwalada Town', state: 'FCT - Abuja', lga: 'Gwagwalada', lat: 8.9500, lng: 7.0750 },
  { name: 'Lagos Island Central', state: 'Lagos', lga: 'Lagos Island', lat: 6.4550, lng: 3.3900 },
  { name: 'Asaba Industrial Layout', state: 'Delta', lga: 'Asaba', lat: 6.2020, lng: 6.7400 },
  { name: 'Calabar South', state: 'Cross River', lga: 'Calabar Municipal', lat: 4.9384, lng: 8.3299 },
  // Aniocha North communities
  { name: 'Issele-Uku', state: 'Delta', lga: 'Aniocha North', lat: 6.0583, lng: 6.7250 },
  { name: 'Obomkpa', state: 'Delta', lga: 'Aniocha North', lat: 6.0617, lng: 6.7450 },
  { name: 'Onicha-Olona', state: 'Delta', lga: 'Aniocha North', lat: 6.0750, lng: 6.7350 },
  { name: 'Onicha-Ugbo', state: 'Delta', lga: 'Aniocha North', lat: 6.0850, lng: 6.7500 },
  { name: 'Onicha-Uku', state: 'Delta', lga: 'Aniocha North', lat: 6.0950, lng: 6.7600 },
  { name: 'Idumuje-Ugboko', state: 'Delta', lga: 'Aniocha North', lat: 6.1050, lng: 6.7700 },
  { name: 'Idumuje-Unor', state: 'Delta', lga: 'Aniocha North', lat: 6.1150, lng: 6.7300 },
  { name: 'Ugbodu', state: 'Delta', lga: 'Aniocha North', lat: 6.1250, lng: 6.7200 },
  { name: 'Ukwu-Nzu', state: 'Delta', lga: 'Aniocha North', lat: 6.1350, lng: 6.7100 },
  // Aniocha South communities
  { name: 'Ubulubu', state: 'Delta', lga: 'Aniocha South', lat: 5.9700, lng: 6.7500 },
  { name: 'Obior', state: 'Delta', lga: 'Aniocha South', lat: 5.9800, lng: 6.7600 },
  { name: 'Issele-Azagba', state: 'Delta', lga: 'Aniocha South', lat: 5.9900, lng: 6.7400 },
  { name: 'Ugodor', state: 'Delta', lga: 'Aniocha South', lat: 6.0000, lng: 6.7300 },
  { name: 'Aniocha South', state: 'Delta', lga: 'Aniocha South', lat: 6.0100, lng: 6.7100 },
  { name: 'Ogwashi-Uku', state: 'Delta', lga: 'Aniocha South', lat: 6.0200, lng: 6.7000 },
  { name: 'Ubulu-Uku', state: 'Delta', lga: 'Aniocha South', lat: 6.0300, lng: 6.7200 },
  { name: 'Ubulu-Unor', state: 'Delta', lga: 'Aniocha South', lat: 6.0400, lng: 6.7100 },
  { name: 'Ubulu-Okiti', state: 'Delta', lga: 'Aniocha South', lat: 6.0500, lng: 6.7300 },
  { name: 'Nsukwa', state: 'Delta', lga: 'Aniocha South', lat: 6.0600, lng: 6.7400 },
  { name: 'Ejeme-Aniogor', state: 'Delta', lga: 'Aniocha South', lat: 6.0700, lng: 6.7200 },
  { name: 'Ewulu', state: 'Delta', lga: 'Aniocha South', lat: 6.0800, lng: 6.7100 },
  { name: 'Umute', state: 'Delta', lga: 'Aniocha South', lat: 6.0900, lng: 6.7000 },
  { name: 'Azamu', state: 'Delta', lga: 'Aniocha South', lat: 6.1000, lng: 6.7500 },
  { name: 'Abugba', state: 'Delta', lga: 'Aniocha South', lat: 6.1100, lng: 6.7600 },
  { name: 'Edo-Ogwashi', state: 'Delta', lga: 'Aniocha South', lat: 6.1200, lng: 6.7300 },
  { name: 'Isheagwu', state: 'Delta', lga: 'Aniocha South', lat: 6.1300, lng: 6.7200 },
  // Bomadi communities
  { name: 'Bomadi', state: 'Delta', lga: 'Bomadi', lat: 4.9500, lng: 5.8000 },
  { name: 'Akugbene', state: 'Delta', lga: 'Bomadi', lat: 4.9600, lng: 5.8100 },
  { name: 'Kpakiama', state: 'Delta', lga: 'Bomadi', lat: 4.9700, lng: 5.8200 },
  { name: 'Okoloba', state: 'Delta', lga: 'Bomadi', lat: 4.9800, lng: 5.8300 },
  { name: 'Ogriagbene', state: 'Delta', lga: 'Bomadi', lat: 4.9900, lng: 5.8400 },
  { name: 'Ogulagha', state: 'Delta', lga: 'Bomadi', lat: 5.0000, lng: 5.8500 },
  { name: 'Esama', state: 'Delta', lga: 'Bomadi', lat: 5.0100, lng: 5.8600 },
  { name: 'Gbaregolo', state: 'Delta', lga: 'Bomadi', lat: 5.0200, lng: 5.8700 },
  { name: 'Kolafiogbene', state: 'Delta', lga: 'Bomadi', lat: 5.0300, lng: 5.8800 },
  // Burutu communities
  { name: 'Burutu', state: 'Delta', lga: 'Burutu', lat: 4.7700, lng: 5.4200 },
  { name: 'Forcados', state: 'Delta', lga: 'Burutu', lat: 4.7800, lng: 5.4300 },
  { name: 'Odimodi', state: 'Delta', lga: 'Burutu', lat: 4.7900, lng: 5.4400 },
  { name: 'Ayakoromo', state: 'Delta', lga: 'Burutu', lat: 4.8000, lng: 5.4500 },
  { name: 'Benibayo', state: 'Delta', lga: 'Burutu', lat: 4.8100, lng: 5.4600 },
  { name: 'Kiagbo', state: 'Delta', lga: 'Burutu', lat: 4.8200, lng: 5.4700 },
  { name: 'Okuama', state: 'Delta', lga: 'Burutu', lat: 4.8300, lng: 5.4800 },
  { name: 'Obatebe', state: 'Delta', lga: 'Burutu', lat: 4.8400, lng: 5.4900 },
  { name: 'Torugbene', state: 'Delta', lga: 'Burutu', lat: 4.8500, lng: 5.5000 },
  { name: 'Toubo Town', state: 'Delta', lga: 'Burutu', lat: 4.8600, lng: 5.5100 },
  { name: 'Ogulagha', state: 'Delta', lga: 'Burutu', lat: 4.8700, lng: 5.5200 },
];

export const NIGERIA_STREETS: Street[] = [
  { name: 'Admiralty Way', state: 'Lagos', lga: 'Eti-Osa', community: 'Lekki Phase 1', lat: 6.4589, lng: 3.6015 },
  { name: 'Ahmadu Bello Way', state: 'FCT - Abuja', lga: 'Abuja Municipal', community: 'Maitama', lat: 9.0737, lng: 7.4800 },
  { name: 'Township Road', state: 'Rivers', lga: 'Port Harcourt', community: 'GRA Phase 2', lat: 4.8166, lng: 7.0498 },
  { name: 'Ring Road', state: 'Oyo', lga: 'Ibadan North', community: 'Challenge', lat: 7.4263, lng: 3.9000 },
  { name: 'Zaria Road', state: 'Kano', lga: 'Kano Municipal', community: 'Sabon Gari', lat: 12.0020, lng: 8.5160 },
  { name: 'Chime Avenue', state: 'Enugu', lga: 'Enugu North', community: 'Independence Layout', lat: 6.4620, lng: 7.4870 },
  { name: '1004 Housing Road', state: 'Enugu', lga: 'Enugu North', community: 'Independence Layout', lat: 6.4466, lng: 7.4893 },
  { name: 'Bodija Road', state: 'Oyo', lga: 'Ibadan North', community: 'Bodija', lat: 7.4400, lng: 3.8889 },
  { name: 'Murtala Muhammed Road', state: 'Kano', lga: 'Kano Municipal', community: 'Fagge', lat: 11.9984, lng: 8.5207 },
  { name: 'Shehu Yar\'Adua Boulevard', state: 'FCT - Abuja', lga: 'Abuja Municipal', community: 'Wuse', lat: 9.0612, lng: 7.5170 },
  { name: 'Aguiyi Ironsi Street', state: 'Enugu', lga: 'Enugu North', community: 'Independence Layout', lat: 6.4539, lng: 7.5044 },
  { name: 'Old GRA Road', state: 'Delta', lga: 'Asaba', community: 'GRA Phase 1', lat: 6.2030, lng: 6.7458 },
  { name: 'GRA Road', state: 'Edo', lga: 'Oredo', community: 'Ikpoba Hill', lat: 6.3636, lng: 5.6130 },
  { name: 'Unity Road', state: 'Anambra', lga: 'Awka South', community: 'Awka', lat: 6.2100, lng: 7.0700 },
  { name: 'Rukuba Road', state: 'Plateau', lga: 'Jos North', community: 'Bukuru', lat: 9.9300, lng: 8.8780 },
  { name: 'Ring Road', state: 'Lagos', lga: 'Ikeja', community: 'Ikeja GRA', lat: 6.6090, lng: 3.3450 },
  { name: 'Bayero University Road', state: 'Kano', lga: 'Kano Municipal', community: 'Sabon Gari', lat: 12.0280, lng: 8.5057 },
  { name: 'Aerodrome Road', state: 'Akwa Ibom', lga: 'Uyo', community: 'Uyo Town', lat: 5.0400, lng: 7.9230 },
  { name: 'Lafia Road', state: 'Nasarawa', lga: 'Lafia', community: 'Lafia GRA', lat: 8.4850, lng: 8.5190 },
  { name: 'Nnamdi Azikiwe Road', state: 'Anambra', lga: 'Onitsha North', community: 'Onitsha', lat: 6.1475, lng: 6.7800 },
];

export const NIGERIA_MARKETS: Market[] = [
  { name: 'Oshodi Market', state: 'Lagos', lga: 'Oshodi-Isolo', lat: 6.5500, lng: 3.3500 },
  { name: 'Balogun Market', state: 'Lagos', lga: 'Lagos Island', lat: 6.4560, lng: 3.3840 },
  { name: 'Wuse Market', state: 'FCT - Abuja', lga: 'Abuja Municipal', lat: 9.0667, lng: 7.4667 },
  { name: 'Ariaria International Market', state: 'Abia', lga: 'Aba North', lat: 5.1167, lng: 7.3667 },
  { name: 'Oil Mill Market', state: 'Rivers', lga: 'Obio-Akpor', lat: 4.8500, lng: 7.0500 },
  { name: 'Kantin Kwari Market', state: 'Kano', lga: 'Kano Municipal', lat: 12.0000, lng: 8.5167 },
];
