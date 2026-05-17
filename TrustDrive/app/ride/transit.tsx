'use client';

import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';

const TRANSIT_OPTIONS = [
  { id: 'brt', label: 'BRT Routes', desc: 'Lagos Bus Rapid Transit integration', emoji: '🚌', cities: ['Lagos'] },
  { id: 'metro', label: 'Blue Rail Line', desc: 'Lagos Red & Blue metro connections', emoji: '🚇', cities: ['Lagos'] },
  { id: 'ferry', label: 'Ferry Services', desc: 'Lagoon ferry terminals', emoji: '⛴️', cities: ['Lagos'] },
  { id: 'shuttle', label: 'City Shuttles', desc: 'Abuja mass transit shuttle links', emoji: '🚐', cities: ['Abuja'] },
];

const CITIES = ['Lagos', 'Abuja', 'Port Harcourt', 'Kano'];

export default function TransitScreen() {
  const [city, setCity] = useState('Lagos');
  const filtered = TRANSIT_OPTIONS.filter(t => t.cities.includes(city));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Transit</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* City Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.cityScroll}>
          {CITIES.map(c => (
            <TouchableOpacity
              key={c}
              style={[styles.cityChip, city === c && styles.cityChipActive]}
              onPress={() => setCity(c)}
            >
              <Text style={[styles.cityChipText, city === c && styles.cityChipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Transit Cards */}
        {filtered.length > 0 ? (
          filtered.map(opt => (
            <TouchableOpacity key={opt.id} style={styles.card} activeOpacity={0.8}>
              <View style={styles.cardIcon}><Text style={styles.cardIconText}>{opt.emoji}</Text></View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardLabel}>{opt.label}</Text>
                <Text style={styles.cardDesc}>{opt.desc}</Text>
              </View>
              <Text style={styles.cardArrow}>›</Text>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🚧</Text>
            <Text style={styles.emptyTitle}>Coming to {city} soon</Text>
            <Text style={styles.emptySub}>We're integrating transit in more cities across Nigeria</Text>
          </View>
        )}

        {/* Info Note */}
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            🇳🇬 TrustDrive Transit helps you connect your ride with public transport seamlessly across Nigerian cities.
          </Text>
        </View>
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
  cityScroll: { marginBottom: 20 },
  cityChip: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: BorderRadius.full, backgroundColor: '#F2F2F2', marginRight: 8 },
  cityChipActive: { backgroundColor: '#0A0A0A' },
  cityChipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  cityChipTextActive: { color: '#fff' },
  card: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, backgroundColor: '#F8F8F8', borderRadius: BorderRadius.xl, marginBottom: 10 },
  cardIcon: { width: 48, height: 48, borderRadius: BorderRadius.lg, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  cardIconText: { fontSize: 24 },
  cardInfo: { flex: 1 },
  cardLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  cardDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  cardArrow: { fontSize: 22, color: '#CCC' },
  emptyState: { alignItems: 'center', paddingVertical: 40, gap: 10 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#0A0A0A' },
  emptySub: { fontSize: 13, color: '#888', textAlign: 'center', lineHeight: 20 },
  infoBox: { marginTop: 16, padding: 16, backgroundColor: '#F0FFF4', borderRadius: BorderRadius.xl, borderWidth: 1, borderColor: '#C8E6C9' },
  infoText: { fontSize: 13, color: '#2E7D32', lineHeight: 20 },
});
