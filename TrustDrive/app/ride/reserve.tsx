'use client';

import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';

const RESERVE_OPTIONS = [
  { id: 'now_plus', label: 'Reserve Now+', desc: 'Schedule a ride up to 90 days in advance', icon: '📅', price: 'From ₦300' },
  { id: 'airport', label: 'Airport Pickup', desc: 'Reliable pickup from MMIA, Nnamdi Azikiwe & more', icon: '✈️', price: 'From ₦3,500' },
  { id: 'event', label: 'Event Ride', desc: 'Prebook for weddings, events & celebrations', icon: '🎉', price: 'From ₦500' },
  { id: 'medical', label: 'Medical Transfer', desc: 'Non-emergency medical transport', icon: '🏥', price: 'From ₦1,200' },
];

export default function ReserveScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Reserve a Ride</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#006400', '#00C853']} style={styles.banner} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
          <Text style={styles.bannerTitle}>Plan ahead,{'\n'}ride stress-free</Text>
          <Text style={styles.bannerSub}>Schedule up to 90 days in advance</Text>
          <Text style={styles.bannerEmoji}>📅</Text>
        </LinearGradient>
        {RESERVE_OPTIONS.map((opt) => (
          <TouchableOpacity key={opt.id} style={styles.card} activeOpacity={0.8}>
            <View style={styles.cardIcon}><Text style={styles.cardIconText}>{opt.icon}</Text></View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardLabel}>{opt.label}</Text>
              <Text style={styles.cardDesc}>{opt.desc}</Text>
            </View>
            <Text style={styles.cardPrice}>{opt.price}</Text>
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
  banner: { borderRadius: BorderRadius['2xl'], padding: 20, marginBottom: 20, flexDirection: 'row', alignItems: 'center' },
  bannerTitle: { fontSize: 18, fontWeight: '800', color: '#fff', flex: 1 },
  bannerSub: { display: 'none' },
  bannerEmoji: { fontSize: 40 },
  card: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl, marginBottom: 10 },
  cardIcon: { width: 48, height: 48, borderRadius: BorderRadius.lg, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  cardIconText: { fontSize: 22 },
  cardInfo: { flex: 1 },
  cardLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  cardDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  cardPrice: { fontSize: 12, fontWeight: '700', color: Colors.brand.primary },
});
