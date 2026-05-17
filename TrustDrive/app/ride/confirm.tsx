'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, BorderRadius, FareConfig } from '@/constants/Colors';
import MapView, { Marker } from '@/components/MapViewWrapper';

const RIDE_OPTIONS = [
  {
    id: 'standard',
    label: 'TrustDrive',
    desc: 'Affordable everyday rides',
    emoji: '🚗',
    price: '₦1,200',
    eta: '4 min',
    capacity: '4',
  },
  {
    id: 'comfort',
    label: 'Comfort',
    desc: 'Newer cars, extra legroom',
    emoji: '🚙',
    price: '₦1,850',
    eta: '7 min',
    capacity: '4',
  },
  {
    id: 'xl',
    label: 'TrustDrive XL',
    desc: 'Rides for groups up to 6',
    emoji: '🚐',
    price: '₦2,400',
    eta: '9 min',
    capacity: '6',
  },
  {
    id: 'exec',
    label: 'Executive',
    desc: 'Premium luxury rides',
    emoji: '🏎️',
    price: '₦4,000',
    eta: '12 min',
    capacity: '4',
  },
];

const PAYMENT_OPTIONS = ['💳 Card', '📱 OPay', '🏦 Transfer', '💵 Cash'];

export default function ConfirmRideScreen() {
  const [selected, setSelected] = useState('standard');
  const [payment, setPayment] = useState('💵 Cash');

  const params = useLocalSearchParams();
  const destName = params.destName as string || 'Victoria Island';
  const destAddress = params.destAddress as string || 'Lagos, Nigeria';
  const destLat = parseFloat(params.destLat as string) || 6.4281;
  const destLng = parseFloat(params.destLng as string) || 3.4219;
  const reason = params.reason as string;

  const selectedRide = RIDE_OPTIONS.find((r) => r.id === selected)!;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Map Area */}
      <View style={styles.mapArea}>
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: destLat,
            longitude: destLng,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
        >
          <Marker
            coordinate={{ latitude: destLat, longitude: destLng }}
            title={destName}
            description={destAddress}
          />
        </MapView>

        {/* Destination Summary Overlay */}
        <View style={styles.mapOverlay}>
          <Text style={styles.mapLabel} numberOfLines={1}>To: {destName}</Text>
          {reason && (
            <Text style={styles.mapReason}>✨ {reason}</Text>
          )}
        </View>

        {/* Back Button overlay */}
        <TouchableOpacity
          style={styles.mapBack}
          onPress={() => router.back()}
        >
          <Text style={styles.mapBackText}>←</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Sheet */}
      <ScrollView
        style={styles.sheet}
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sheetTitle}>Choose a ride</Text>

        {/* Ride Options */}
        {RIDE_OPTIONS.map((ride) => (
          <TouchableOpacity
            key={ride.id}
            style={[styles.rideCard, selected === ride.id && styles.rideCardSelected]}
            onPress={() => setSelected(ride.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.rideEmoji}>{ride.emoji}</Text>
            <View style={styles.rideInfo}>
              <Text style={styles.rideLabel}>{ride.label}</Text>
              <Text style={styles.rideDesc}>{ride.desc}</Text>
              <Text style={styles.rideEta}>🕐 {ride.eta} · 👤 {ride.capacity}</Text>
            </View>
            <Text
              style={[
                styles.ridePrice,
                selected === ride.id && styles.ridePriceSelected,
              ]}
            >
              {ride.price}
            </Text>
            {selected === ride.id && (
              <View style={styles.selectedDot} />
            )}
          </TouchableOpacity>
        ))}

        {/* Payment */}
        <Text style={styles.paymentLabel}>Payment</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.paymentScroll}>
          {PAYMENT_OPTIONS.map((p) => (
            <TouchableOpacity
              key={p}
              style={[styles.paymentChip, payment === p && styles.paymentChipActive]}
              onPress={() => setPayment(p)}
            >
              <Text style={[styles.paymentChipText, payment === p && styles.paymentChipTextActive]}>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Book CTA */}
        <TouchableOpacity
          onPress={() => router.push('/ride/tracking')}
          style={styles.bookBtn}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['#006400', '#00C853']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.bookGradient}
          >
            <Text style={styles.bookText}>Book {selectedRide.label} · {selectedRide.price}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },

  mapArea: { height: 280, position: 'relative' },
  map: { flex: 1 },
  mapOverlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
    backgroundColor: '#FFF',
    padding: 12,
    borderRadius: BorderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  mapLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  mapReason: { fontSize: 12, color: Colors.brand.primary, marginTop: 4, fontWeight: '500' },
  mapBack: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  mapBackText: { fontSize: 20, color: '#0A0A0A' },

  sheet: { flex: 1 },
  sheetContent: { padding: 20, paddingBottom: 40 },
  sheetTitle: { fontSize: 20, fontWeight: '800', color: '#0A0A0A', marginBottom: 16 },

  rideCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: BorderRadius.xl,
    borderWidth: 1.5,
    borderColor: '#EEEEEE',
    marginBottom: 10,
    backgroundColor: '#FAFAFA',
    position: 'relative',
  },
  rideCardSelected: {
    borderColor: Colors.brand.primary,
    backgroundColor: '#F0FFF4',
  },
  rideEmoji: { fontSize: 28, width: 36, textAlign: 'center' },
  rideInfo: { flex: 1 },
  rideLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  rideDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  rideEta: { fontSize: 11, color: '#888', marginTop: 3 },
  ridePrice: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  ridePriceSelected: { color: Colors.brand.primary },
  selectedDot: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.brand.primary,
  },

  paymentLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0A0A0A',
    marginTop: 16,
    marginBottom: 10,
  },
  paymentScroll: { marginBottom: 20 },
  paymentChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: BorderRadius.full,
    backgroundColor: '#F2F2F2',
    marginRight: 8,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  paymentChipActive: {
    borderColor: Colors.brand.primary,
    backgroundColor: '#F0FFF4',
  },
  paymentChipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  paymentChipTextActive: { color: Colors.brand.primary },

  bookBtn: { borderRadius: BorderRadius.xl, overflow: 'hidden' },
  bookGradient: { paddingVertical: 17, alignItems: 'center' },
  bookText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
});
