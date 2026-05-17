'use client';

import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';

const RENTAL_PACKAGES = [
  { id: '1hr', label: '1 Hour', desc: 'Quick errands around the city', price: '₦2,500', popular: false },
  { id: '3hr', label: '3 Hours', desc: 'Meetings & multiple stops', price: '₦6,500', popular: true },
  { id: '6hr', label: '6 Hours', desc: 'Full morning or afternoon', price: '₦11,000', popular: false },
  { id: '12hr', label: '12 Hours', desc: 'Full business day', price: '₦18,000', popular: false },
  { id: 'full', label: 'Full Day (24hrs)', desc: 'Your car for the entire day', price: '₦28,000', popular: false },
];

const CAR_CLASSES = [
  { id: 'economy', label: 'Economy', emoji: '🚗', desc: 'Toyota Corolla or similar' },
  { id: 'suv', label: 'SUV', emoji: '🚙', desc: 'Toyota Prado or similar' },
  { id: 'luxury', label: 'Luxury', emoji: '🏎️', desc: 'Mercedes E-Class or similar' },
];

export default function RentScreen() {
  const [selectedPkg, setSelectedPkg] = useState('3hr');
  const [selectedCar, setSelectedCar] = useState('economy');
  const pkg = RENTAL_PACKAGES.find(p => p.id === selectedPkg)!;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Rent a Car</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Car Class */}
        <Text style={styles.sectionLabel}>Car Class</Text>
        <View style={styles.carRow}>
          {CAR_CLASSES.map(car => (
            <TouchableOpacity
              key={car.id}
              style={[styles.carCard, selectedCar === car.id && styles.carCardActive]}
              onPress={() => setSelectedCar(car.id)}
            >
              <Text style={styles.carEmoji}>{car.emoji}</Text>
              <Text style={[styles.carLabel, selectedCar === car.id && styles.carLabelActive]}>{car.label}</Text>
              <Text style={styles.carDesc}>{car.desc}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Duration Packages */}
        <Text style={styles.sectionLabel}>Duration</Text>
        {RENTAL_PACKAGES.map(p => (
          <TouchableOpacity
            key={p.id}
            style={[styles.pkgCard, selectedPkg === p.id && styles.pkgCardActive]}
            onPress={() => setSelectedPkg(p.id)}
          >
            <View style={styles.pkgInfo}>
              <View style={styles.pkgTitleRow}>
                <Text style={styles.pkgLabel}>{p.label}</Text>
                {p.popular && <View style={styles.popularBadge}><Text style={styles.popularText}>Popular</Text></View>}
              </View>
              <Text style={styles.pkgDesc}>{p.desc}</Text>
            </View>
            <Text style={[styles.pkgPrice, selectedPkg === p.id && styles.pkgPriceActive]}>{p.price}</Text>
          </TouchableOpacity>
        ))}

        {/* Book CTA */}
        <TouchableOpacity style={styles.bookBtn} activeOpacity={0.85}>
          <LinearGradient colors={['#006400', '#00C853']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.bookGradient}>
            <Text style={styles.bookText}>Book Rental · {pkg.price}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#EEE' },
  backBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#F2F2F2', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 18, color: '#0A0A0A' },
  title: { fontSize: 20, fontWeight: '800', color: '#0A0A0A' },
  content: { padding: 16, paddingBottom: 60 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 12, marginTop: 8 },
  carRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  carCard: { flex: 1, padding: 12, borderRadius: BorderRadius.xl, backgroundColor: '#F8F8F8', alignItems: 'center', borderWidth: 1.5, borderColor: 'transparent' },
  carCardActive: { borderColor: Colors.brand.primary, backgroundColor: '#F0FFF4' },
  carEmoji: { fontSize: 28, marginBottom: 6 },
  carLabel: { fontSize: 13, fontWeight: '700', color: '#0A0A0A', marginBottom: 2 },
  carLabelActive: { color: Colors.brand.primary },
  carDesc: { fontSize: 10, color: '#888', textAlign: 'center' },
  pkgCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: BorderRadius.xl, borderWidth: 1.5, borderColor: '#EEEEEE', marginBottom: 10, backgroundColor: '#FAFAFA' },
  pkgCardActive: { borderColor: Colors.brand.primary, backgroundColor: '#F0FFF4' },
  pkgInfo: { flex: 1 },
  pkgTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pkgLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  popularBadge: { backgroundColor: '#FFD700', borderRadius: BorderRadius.full, paddingHorizontal: 8, paddingVertical: 2 },
  popularText: { fontSize: 10, fontWeight: '800', color: '#0A0A0A' },
  pkgDesc: { fontSize: 12, color: '#888', marginTop: 3 },
  pkgPrice: { fontSize: 16, fontWeight: '800', color: '#0A0A0A' },
  pkgPriceActive: { color: Colors.brand.primary },
  bookBtn: { borderRadius: BorderRadius.xl, overflow: 'hidden', marginTop: 10 },
  bookGradient: { paddingVertical: 17, alignItems: 'center' },
  bookText: { fontSize: 16, fontWeight: '800', color: '#fff' },
});
