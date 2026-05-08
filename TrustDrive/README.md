# 🚗 TrustDrive

**Nigeria's Trusted Ride-Sharing App** — An Expo-powered Uber-like platform built for riders across Nigeria.

---

## 📱 Project Overview

TrustDrive is a full-stack mobile ride-hailing app built with **Expo Router** (file-based routing), **React Native**, and **TypeScript**. It targets the Nigerian market with NGN pricing, local payment integrations (Paystack, OPay, PalmPay), and coverage across 12+ major cities.

---

## 🗂️ Project Structure

```
TrustDrive/
├── app/
│   ├── _layout.tsx              # Root layout (fonts, splash, navigation)
│   ├── +not-found.tsx           # 404 screen
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Bottom tab navigator
│   │   ├── index.tsx            # 🏠 Home (Rides/Delivery, Where to?, Shortcuts)
│   │   ├── services.tsx         # 🛍️ Services (all ride & delivery options)
│   │   ├── activity.tsx         # 📋 Activity (trip history)
│   │   └── account.tsx          # 👤 Account (profile, wallet, settings)
│   ├── (auth)/
│   │   ├── _layout.tsx          # Auth stack layout
│   │   ├── login.tsx            # Phone number login (+234)
│   │   ├── verify.tsx           # 6-digit OTP verification
│   │   └── register.tsx         # New user registration
│   └── ride/
│       ├── destination.tsx      # Where to? destination picker
│       ├── confirm.tsx          # Choose ride type + payment
│       └── tracking.tsx         # Live ride tracking
├── components/
│   ├── HapticTab.tsx            # Haptic-feedback tab button
│   └── ui/
│       ├── IconSymbol.tsx       # SF Symbols wrapper (iOS)
│       └── TabBarBackground.tsx # Frosted glass tab bar
├── constants/
│   └── Colors.ts                # Brand colors, Nigeria config, fare constants
├── hooks/
│   ├── useColorScheme.ts        # Light/dark mode hook
│   └── useThemeColor.ts         # Color resolver hook
├── assets/
│   ├── fonts/                   # Custom fonts (SpaceMono)
│   └── images/                  # App icon, splash, adaptive icon
├── app.json                     # Expo app configuration
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
└── babel.config.js              # Babel with reanimated plugin
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
cd TrustDrive
npm install
```

### 2. Start the development server
```bash
npx expo start
```

### 3. Run on device/simulator
- **iOS**: Press `i` or scan QR with Expo Go
- **Android**: Press `a` or scan QR with Expo Go
- **Web**: Press `w`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Green | `#006400` (Nigerian Green) |
| Accent Gold | `#FFD700` |
| Dark BG | `#0A0A0A` |
| Base Font | SpaceMono |

---

## 🇳🇬 Nigeria-Specific Features

- **Currency**: Nigerian Naira (₦ NGN)
- **Dial Code**: +234 with 🇳🇬 flag
- **12 Major Cities**: Lagos, Abuja, Port Harcourt, Kano, Ibadan, etc.
- **Payment Methods**: Paystack, OPay, PalmPay, Bank Transfer, USSD, Cash
- **Languages**: English, Yoruba, Hausa, Igbo, Pidgin
- **Emergency**: SOS button in ride tracking screen
- **Fare Structure**: ₦300 base + ₦150/km + ₦20/min (80% driver / 20% platform)

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo-router` | File-based navigation |
| `expo-location` | GPS & location services |
| `expo-linear-gradient` | Premium gradient UI |
| `react-native-maps` | Map integration |
| `react-native-reanimated` | Smooth animations |
| `zustand` | Lightweight state management |
| `expo-haptics` | Tactile feedback |

---

## 🛣️ Ride Flow

```
Home → "Where to?" → Destination Picker → Confirm Ride → Live Tracking
```

---

## 📞 Support

- **Email**: support@trustdrive.ng
- **Phone**: +234-800-TRUSTDRIVE
- **Emergency SOS**: +234-800-TRUSTSOS

---

*Built with ❤️ for Nigeria 🇳🇬*
