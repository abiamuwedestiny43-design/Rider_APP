import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
  Platform,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, NigeriaConfig, Spacing, BorderRadius } from '@/constants/Colors';
import { useRideStore } from '@/store/rideStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ─── Header ──────────────────────────────────────────────────────────────────
const Header = () => (
  <View style={styles.header}>
    <View>
      <Text style={styles.greeting}>Good Evening, Rider</Text>
      <Text style={styles.subGreeting}>Where are we heading tonight? 🌙</Text>
    </View>
    <TouchableOpacity 
      style={styles.safetyShield}
      onPress={() => router.push('/onboarding/safety')}
    >
       <Text style={styles.shieldIcon}>🛡️</Text>
       <Text style={styles.shieldText}>Safety</Text>
    </TouchableOpacity>
    <TouchableOpacity 
      style={styles.driverSwitch}
      onPress={() => router.push('/driver/dashboard')}
    >
       <Text style={styles.switchIcon}>🚕</Text>
       <Text style={styles.switchText}>Driver Mode</Text>
    </TouchableOpacity>
  </View>
);

// ─── Top Mode Tabs ────────────────────────────────────────────────────────────
type Mode = 'Rides' | 'Delivery';

const ModeTabs = ({
  active,
  onChange,
}: {
  active: Mode;
  onChange: (m: Mode) => void;
}) => (
  <View style={styles.modeTabs}>
    {(['Rides', 'Delivery'] as Mode[]).map((mode) => (
      <TouchableOpacity
        key={mode}
        style={[styles.modeTab, active === mode && styles.modeTabActive]}
        onPress={() => onChange(mode)}
        activeOpacity={0.75}
      >
        <Text style={styles.modeTabIcon}>
          {mode === 'Rides' ? '🚗' : '📦'}
        </Text>
        <Text
          style={[
            styles.modeTabText,
            active === mode && styles.modeTabTextActive,
          ]}
        >
          {mode}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
);

// ─── Where To Search Bar ──────────────────────────────────────────────────────
const WhereToBar = () => (
  <TouchableOpacity
    style={styles.searchBar}
    onPress={() => router.push('/ride/select')}
    activeOpacity={0.85}
  >
    <View style={styles.searchIconBox}>
      <Text style={styles.searchIcon}>🔍</Text>
    </View>
    <Text style={styles.searchPlaceholder}>Where to?</Text>
    <TouchableOpacity style={styles.nowChip}>
      <Text style={styles.nowChipText}>🕐  Now</Text>
      <Text style={styles.nowChevron}>▾</Text>
    </TouchableOpacity>
  </TouchableOpacity>
);

// ─── Promo Banner Card ────────────────────────────────────────────────────────
const PromoBanner = () => (
  <View style={styles.promoBanner}>
    {/* Background illustration area */}
    <LinearGradient
      colors={['#1a7a2e', '#006400', '#004d00']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.promoGradient}
    >
      {/* Decorative circles */}
      <View style={styles.promoCircle1} />
      <View style={styles.promoCircle2} />

      {/* Car illustration (emoji placeholder until assets added) */}
      <View style={styles.promoCarArea}>
        <Text style={styles.promoCarEmoji}>🚗</Text>
        <View style={styles.promoPeopleRow}>
          <Text style={styles.promoPeopleEmoji}>🧑‍💼</Text>
          <Text style={styles.promoPeopleEmoji}>👩</Text>
          <Text style={styles.promoPeopleEmoji}>🧑</Text>
        </View>
      </View>

      {/* Text content */}
      <View style={styles.promoContent}>
        <Text style={styles.promoTitle}>TrustDrive across Nigeria</Text>
        <Text style={styles.promoSubtitle}>
          Safe, affordable rides in Lagos, Abuja, PH & more
        </Text>
        <TouchableOpacity 
          style={styles.promoCta}
          onPress={() => router.push('/ride/matching')}
        >
          <Text style={styles.promoCtaText}>Book a ride today →</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  </View>
);

// ─── Shortcuts Data ───────────────────────────────────────────────────────────
const SHORTCUTS = [
  { id: 'reserve', label: 'Reserve', icon: '📅', route: '/ride/reserve' },
  { id: 'rent', label: 'Rent', icon: '🔑', route: '/ride/rent' },
  { id: 'travel', label: 'Travel', icon: '✈️', route: '/ride/travel' },
  { id: 'transit', label: 'Transit', icon: '🚌', route: '/ride/transit' },
];

// ─── Shortcut Grid ────────────────────────────────────────────────────────────
const ShortcutGrid = () => (
  <View style={styles.shortcutsSection}>
    <View style={styles.shortcutsHeader}>
      <Text style={styles.shortcutsTitle}>Your shortcuts</Text>
      <TouchableOpacity>
        <Text style={styles.seeAll}>See all</Text>
      </TouchableOpacity>
    </View>
    <View style={styles.shortcutsGrid}>
      {SHORTCUTS.map((s) => (
        <TouchableOpacity
          key={s.id}
          style={styles.shortcutItem}
          onPress={() => router.push(s.route as any)}
          activeOpacity={0.8}
        >
          <View style={styles.shortcutIconBox}>
            <Text style={styles.shortcutIcon}>{s.icon}</Text>
          </View>
          <Text style={styles.shortcutLabel}>{s.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

// ─── HOME SCREEN ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const [activeMode, setActiveMode] = useState<Mode>('Rides');
  const activeRide = useRideStore(state => state.activeRide);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Header />
        <ModeTabs active={activeMode} onChange={setActiveMode} />

        {activeRide && (
          <TouchableOpacity 
            style={styles.activeRideCard}
            onPress={() => router.push('/ride/tracking')}
          >
             <View style={styles.activeRideTop}>
                <View>
                   <Text style={styles.activeRideTitle}>Active Trip · {activeRide.status === 'matched' ? 'Captain is on the way' : 'On Trip'}</Text>
                   <Text style={styles.activeRideDriver}>{activeRide.driverName} · {activeRide.vehicle}</Text>
                </View>
                <View style={styles.otpBox}>
                   <Text style={styles.otpLabel}>OTP</Text>
                   <Text style={styles.otpValue}>{activeRide.otp}</Text>
                </View>
             </View>
             <View style={styles.activeRideBottom}>
                <Text style={styles.activeRideSub}>Share this OTP with captain to start the ride</Text>
                <Text style={styles.activeRidePlate}>{activeRide.plate}</Text>
             </View>
          </TouchableOpacity>
        )}

        <WhereToBar />
        <PromoBanner />
        <ShortcutGrid />
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },

  // ── Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 20,
  },
  greeting: { fontSize: 22, fontWeight: '900', color: '#0A0A0A' },
  subGreeting: { fontSize: 13, color: '#666', marginTop: 4 },
  safetyShield: { 
    backgroundColor: '#E8F5E9', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 20, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6,
    borderWidth: 1,
    borderColor: '#C6F6D5',
  },
  shieldIcon: { fontSize: 16 },
  shieldText: { fontSize: 12, fontWeight: '800', color: '#006400' },
  driverSwitch: { 
    backgroundColor: '#F0F0F0', 
    paddingHorizontal: 12, 
    paddingVertical: 8, 
    borderRadius: 20, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginLeft: 10,
  },
  switchIcon: { fontSize: 16 },
  switchText: { fontSize: 12, fontWeight: '800', color: '#333' },

  // ── Mode Tabs
  modeTabs: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    paddingBottom: 12,
    gap: 4,
  },
  modeTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: BorderRadius.full,
    backgroundColor: 'transparent',
  },
  modeTabActive: {
    backgroundColor: '#F0F0F0',
  },
  modeTabIcon: {
    fontSize: 16,
  },
  modeTabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#888',
  },
  modeTabTextActive: {
    color: '#0A0A0A',
    fontWeight: '700',
  },

  // ── Search Bar
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: '#F6F6F6',
    borderRadius: BorderRadius.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },
  searchIconBox: {
    marginRight: 10,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchPlaceholder: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: '#0A0A0A',
  },
  nowChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  nowChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#0A0A0A',
  },
  nowChevron: {
    fontSize: 10,
    color: '#444',
  },

  // ── Promo Banner
  promoBanner: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
  },
  promoGradient: {
    height: 190,
    padding: 20,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  promoCircle1: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: -60,
    right: -40,
  },
  promoCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: 20,
    right: 60,
  },
  promoCarArea: {
    position: 'absolute',
    top: 16,
    right: 16,
    alignItems: 'center',
  },
  promoCarEmoji: {
    fontSize: 52,
  },
  promoPeopleRow: {
    flexDirection: 'row',
    gap: 2,
    marginTop: 4,
  },
  promoPeopleEmoji: {
    fontSize: 18,
  },
  promoContent: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  promoTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  promoSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 10,
    lineHeight: 17,
  },
  promoCta: {
    alignSelf: 'flex-start',
  },
  promoCtaText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
    textDecorationLine: 'underline',
  },

  // ── Shortcuts
  shortcutsSection: {
    paddingHorizontal: 16,
  },
  shortcutsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  shortcutsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0A0A0A',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0A0A0A',
    textDecorationLine: 'underline',
  },
  shortcutsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  shortcutItem: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  shortcutIconBox: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.xl,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutIcon: {
    fontSize: 26,
  },
  shortcutLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#0A0A0A',
    textAlign: 'center',
  },
});
