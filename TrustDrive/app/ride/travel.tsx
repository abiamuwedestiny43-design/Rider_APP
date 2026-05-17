'use client';

import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius, NigeriaConfig } from '@/constants/Colors';

const INTERSTATE_ROUTES = [
  { id: 'lag-abj', from: 'Lagos', to: 'Abuja', duration: '6-7 hrs', price: '₦18,000', emoji: '🛣️' },
  { id: 'lag-ph', from: 'Lagos', to: 'Port Harcourt', duration: '5-6 hrs', price: '₦16,000', emoji: '🛢️' },
  { id: 'abj-kan', from: 'Abuja', to: 'Kano', duration: '4-5 hrs', price: '₦12,000', emoji: '🕌' },
  { id: 'lag-enu', from: 'Lagos', to: 'Enugu', duration: '7-8 hrs', price: '₦20,000', emoji: '⛰️' },
  { id: 'lag-iba', from: 'Lagos', to: 'Ibadan', duration: '2-3 hrs', price: '₦6,500', emoji: '🌿' },
];

const AIRPORT_ROUTES = [
  { id: 'mmia', label: 'Murtala Muhammed (Lagos)', code: 'LOS', emoji: '✈️' },
  { id: 'naia', label: 'Nnamdi Azikiwe (Abuja)', code: 'ABV', emoji: '🏛️' },
  { id: 'phia', label: 'Port Harcourt Int\'l', code: 'PHC', emoji: '🛢️' },
  { id: 'knia', label: 'Mallam Aminu Kano', code: 'KAN', emoji: '🕌' },
];

export default function TravelScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Travel</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Airport Transfers */}
        <Text style={styles.sectionLabel}>Airport Transfers</Text>
        <View style={styles.airportGrid}>
          {AIRPORT_ROUTES.map(a => (
            <TouchableOpacity key={a.id} style={styles.airportCard} activeOpacity={0.8}>
              <Text style={styles.airportEmoji}>{a.emoji}</Text>
              <Text style={styles.airportCode}>{a.code}</Text>
              <Text style={styles.airportLabel} numberOfLines={2}>{a.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Interstate */}
        <Text style={styles.sectionLabel}>Interstate Routes</Text>
        {INTERSTATE_ROUTES.map(route => (
          <TouchableOpacity key={route.id} style={styles.routeCard} activeOpacity={0.8}>
            <View style={styles.routeLeft}>
              <Text style={styles.routeEmoji}>{route.emoji}</Text>
              <View>
                <Text style={styles.routeTitle}>{route.from} → {route.to}</Text>
                <Text style={styles.routeDuration}>🕐 {route.duration}</Text>
              </View>
            </View>
            <View style={styles.routeRight}>
              <Text style={styles.routePrice}>{route.price}</Text>
              <Text style={styles.routeBook}>Book →</Text>
            </View>
          </TouchableOpacity>
        ))}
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
  sectionLabel: { fontSize: 13, fontWeight: '700', color: '#888', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 12, marginTop: 4 },
  airportGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  airportCard: { width: '47%', padding: 14, borderRadius: BorderRadius.xl, backgroundColor: '#F8F8F8', alignItems: 'center', gap: 4 },
  airportEmoji: { fontSize: 28 },
  airportCode: { fontSize: 18, fontWeight: '900', color: Colors.brand.primary },
  airportLabel: { fontSize: 11, color: '#555', textAlign: 'center', lineHeight: 15 },
  routeCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl, marginBottom: 10 },
  routeLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  routeEmoji: { fontSize: 26 },
  routeTitle: { fontSize: 14, fontWeight: '700', color: '#0A0A0A' },
  routeDuration: { fontSize: 12, color: '#888', marginTop: 3 },
  routeRight: { alignItems: 'flex-end', gap: 2 },
  routePrice: { fontSize: 15, fontWeight: '800', color: '#0A0A0A' },
  routeBook: { fontSize: 12, color: Colors.brand.primary, fontWeight: '700' },
});
