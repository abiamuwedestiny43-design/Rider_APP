'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Share,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { useRideStore } from '@/store/rideStore';

export default function RideCompleteScreen() {
  const [rating, setRating] = useState(0);
  const [roadCondition, setRoadCondition] = useState<string | null>(null);
  const activeRide = useRideStore(state => state.activeRide);
  const setActiveRide = useRideStore(state => state.setActiveRide);

  const handleDownloadInvoice = async () => {
    const invoiceContent = `
      TRUSTDRIVE RECEIPT
      ------------------
      Date: ${new Date().toLocaleDateString()}
      Driver: ${activeRide?.driverName}
      Plate: ${activeRide?.plate}
      From: ${activeRide?.pickup}
      To: ${activeRide?.destination}
      Fare: ₦2,450.00
      Status: PAID
    `;

    try {
      await Share.share({
        message: invoiceContent,
        title: 'TrustDrive Ride Receipt',
      });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const handleFinish = () => {
    setActiveRide(null); // Clear active ride
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
           <View style={styles.checkIconBox}>
              <Text style={styles.checkIcon}>✓</Text>
           </View>
           <Text style={styles.title}>Ride Completed!</Text>
           <Text style={styles.subTitle}>You've arrived at your destination.</Text>
        </View>

        <View style={styles.fareCard}>
           <Text style={styles.fareLabel}>Final Fare</Text>
           <Text style={styles.fareValue}>₦2,450.00</Text>
           <Text style={styles.paymentMethod}>Paid via TrustDrive Wallet</Text>
        </View>

        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Rate your Captain</Text>
           <View style={styles.starRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <TouchableOpacity key={s} onPress={() => setRating(s)}>
                   <Text style={[styles.star, rating >= s && styles.starActive]}>
                     {rating >= s ? '★' : '☆'}
                   </Text>
                </TouchableOpacity>
              ))}
           </View>
        </View>

        <View style={styles.section}>
           <Text style={styles.sectionTitle}>Report Road Condition</Text>
           <View style={styles.chipRow}>
              {['Smooth', 'Bumpy', 'Potholes', 'Flooded'].map((c) => (
                <TouchableOpacity 
                  key={c} 
                  style={[styles.chip, roadCondition === c && styles.chipActive]}
                  onPress={() => setRoadCondition(c)}
                >
                   <Text style={[styles.chipText, roadCondition === c && styles.chipTextActive]}>{c}</Text>
                </TouchableOpacity>
              ))}
           </View>
        </View>

        <TouchableOpacity style={styles.invoiceBtn} onPress={handleDownloadInvoice}>
           <Text style={styles.invoiceBtnText}>📄 Download PDF Receipt</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.finishBtn} onPress={handleFinish}>
           <Text style={styles.finishBtnText}>Back to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { padding: 24, alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 32 },
  checkIconBox: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#E8F5E9', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  checkIcon: { fontSize: 32, color: Colors.brand.primary, fontWeight: '900' },
  title: { fontSize: 24, fontWeight: '800', color: '#0A0A0A' },
  subTitle: { fontSize: 14, color: '#666', marginTop: 4 },

  fareCard: {
    width: '100%',
    backgroundColor: '#F8F8F8',
    borderRadius: BorderRadius.xl,
    padding: 24,
    alignItems: 'center',
    marginBottom: 32,
  },
  fareLabel: { fontSize: 12, fontWeight: '700', color: '#888', textTransform: 'uppercase' },
  fareValue: { fontSize: 36, fontWeight: '900', color: '#0A0A0A', marginVertical: 8 },
  paymentMethod: { fontSize: 13, color: Colors.brand.primary, fontWeight: '600' },

  section: { width: '100%', marginBottom: 32 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#0A0A0A', marginBottom: 16 },
  starRow: { flexDirection: 'row', justifyContent: 'center', gap: 12 },
  star: { fontSize: 40, color: '#DDD' },
  starActive: { color: '#FFD700' },

  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, backgroundColor: '#F0F0F0' },
  chipActive: { backgroundColor: Colors.brand.primary },
  chipText: { fontSize: 14, color: '#666', fontWeight: '600' },
  chipTextActive: { color: '#FFF' },

  invoiceBtn: { width: '100%', padding: 16, borderRadius: BorderRadius.lg, borderWidth: 1, borderColor: '#EEE', alignItems: 'center', marginBottom: 12 },
  invoiceBtnText: { fontSize: 15, fontWeight: '700', color: '#444' },

  finishBtn: { width: '100%', backgroundColor: '#0A0A0A', padding: 18, borderRadius: BorderRadius.xl, alignItems: 'center' },
  finishBtnText: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
