'use client';

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, NigeriaConfig, BorderRadius } from '@/constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SERVICE_CATEGORIES = [
  {
    id: 'rides',
    title: 'Rides',
    items: [
      { id: 'standard', label: 'Standard', icon: '🚗', desc: 'Affordable everyday rides', price: 'From ₦300' },
      { id: 'comfort', label: 'Comfort', icon: '🚙', desc: 'Newer cars, extra legroom', price: 'From ₦500' },
      { id: 'xl', label: 'TrustDrive XL', icon: '🚐', desc: 'Rides for groups up to 6', price: 'From ₦700' },
      { id: 'exec', label: 'Executive', icon: '🏎️', desc: 'Premium luxury rides', price: 'From ₦1,200' },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    items: [
      { id: 'pkg', label: 'Package', icon: '📦', desc: 'Send packages across the city', price: 'From ₦400' },
      { id: 'food', label: 'Food', icon: '🍱', desc: 'Hot meals delivered fast', price: 'From ₦200' },
    ],
  },
  {
    id: 'rentals',
    title: 'Rentals & Travel',
    items: [
      { id: 'rent', label: 'Hourly Rent', icon: '🔑', desc: 'Rent a car by the hour', price: 'From ₦2,500/hr' },
      { id: 'airport', label: 'Airport Transfer', icon: '✈️', desc: 'Reliable airport pickup/dropoff', price: 'From ₦3,500' },
      { id: 'interstate', label: 'Interstate', icon: '🛣️', desc: 'Lagos–Abuja and beyond', price: 'From ₦15,000' },
    ],
  },
];

export default function ServicesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Services</Text>
        <Text style={styles.headerSub}>Everything TrustDrive offers in Nigeria</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Featured Banner */}
        <LinearGradient
          colors={['#006400', '#00C853']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.featuredBanner}
        >
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerTitle}>Ride across{'\n'}Nigeria safely</Text>
            <Text style={styles.bannerSub}>Available in 12+ cities</Text>
          </View>
          <Text style={styles.bannerEmoji}>🇳🇬</Text>
        </LinearGradient>

        {/* Service Categories */}
        {SERVICE_CATEGORIES.map((cat) => (
          <View key={cat.id} style={styles.category}>
            <Text style={styles.categoryTitle}>{cat.title}</Text>
            {cat.items.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.serviceCard}
                activeOpacity={0.8}
              >
                <View style={styles.serviceIconBox}>
                  <Text style={styles.serviceIcon}>{item.icon}</Text>
                </View>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceLabel}>{item.label}</Text>
                  <Text style={styles.serviceDesc}>{item.desc}</Text>
                </View>
                <Text style={styles.servicePrice}>{item.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#0A0A0A' },
  headerSub: { fontSize: 13, color: '#888', marginTop: 2 },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 100 },
  featuredBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius['2xl'],
    padding: 20,
    marginBottom: 24,
  },
  bannerLeft: { flex: 1 },
  bannerTitle: { fontSize: 18, fontWeight: '800', color: '#fff', lineHeight: 24 },
  bannerSub: { fontSize: 12, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  bannerEmoji: { fontSize: 48 },
  category: { marginBottom: 24 },
  categoryTitle: { fontSize: 17, fontWeight: '700', color: '#0A0A0A', marginBottom: 12 },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: BorderRadius.xl,
    padding: 14,
    marginBottom: 10,
  },
  serviceIconBox: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  serviceIcon: { fontSize: 22 },
  serviceInfo: { flex: 1 },
  serviceLabel: { fontSize: 15, fontWeight: '600', color: '#0A0A0A' },
  serviceDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  servicePrice: { fontSize: 12, fontWeight: '700', color: Colors.brand.primary },
});
