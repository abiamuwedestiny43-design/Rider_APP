// TrustDrive — Nigeria's Trusted Ride-Sharing App
// Brand & Design Constants

export const Colors = {
  light: {
    text: '#11181C',
    background: '#fff',
    tint: '#006400',         // Deep Nigerian Green
    tabIconDefault: '#687076',
    tabIconSelected: '#006400',
  },
  dark: {
    text: '#ECEDEE',
    background: '#0A0A0A',
    tint: '#00C853',          // Vibrant Green for dark mode
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#00C853',
  },

  // TrustDrive Brand Palette
  brand: {
    primary: '#006400',       // Nigerian Green
    primaryLight: '#00C853',
    primaryDark: '#004d00',
    accent: '#FFD700',        // Gold accent
    accentDark: '#FFA000',
    black: '#0A0A0A',
    white: '#FFFFFF',
    surface: '#F5F5F5',
    surfaceDark: '#1A1A1A',
    border: '#E0E0E0',
    borderDark: '#2A2A2A',
    error: '#D32F2F',
    success: '#388E3C',
    warning: '#F57C00',
    info: '#0288D1',
  },

  // Nigerian flag reference
  nigeria: {
    green: '#008751',
    white: '#FFFFFF',
  },
};

export const Typography = {
  fontFamily: {
    regular: 'SpaceMono',
    // Will extend with custom fonts
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },
  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
    black: '900',
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 10,
  },
};

// Nigeria-specific config
export const NigeriaConfig = {
  country: 'Nigeria',
  countryCode: 'NG',
  dialCode: '+234',
  currency: 'NGN',
  currencySymbol: '₦',
  timezone: 'Africa/Lagos',
  majorCities: [
    'Lagos',
    'Abuja',
    'Kano',
    'Ibadan',
    'Port Harcourt',
    'Benin City',
    'Maiduguri',
    'Zaria',
    'Aba',
    'Jos',
    'Enugu',
    'Warri',
  ],
  paymentMethods: [
    'Paystack',
    'Flutterwave',
    'OPay',
    'PalmPay',
    'Bank Transfer',
    'Cash',
    'USSD',
  ],
  languages: ['English', 'Yoruba', 'Hausa', 'Igbo', 'Pidgin'],
  emergencyNumbers: {
    police: '112',
    ambulance: '112',
    trustDriveSOS: '+234-800-TRUSTSOS',
  },
};

// Fare constants (Nigerian Naira)
export const FareConfig = {
  baseFare: 300,           // ₦300 base fare
  perKm: 150,              // ₦150 per km
  perMinute: 20,           // ₦20 per minute
  minimumFare: 500,        // ₦500 minimum fare
  cancellationFee: 200,    // ₦200 cancellation fee
  bookingFee: 50,          // ₦50 booking fee
  surgeMultiplier: 1.5,    // 1.5x surge during peak
  driverCommission: 0.80,  // Driver keeps 80%
  platformFee: 0.20,       // Platform takes 20%
};
