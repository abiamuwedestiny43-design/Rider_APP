'use client';

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const RECENT_TRIPS = [
  { id: '1', rider: 'Ayo B.', fare: '₦2,450', time: '10:45 AM', date: 'May 08', status: 'Completed' },
  { id: '2', rider: 'Lola S.', fare: '₦1,200', time: '09:20 AM', date: 'May 08', status: 'Completed' },
  { id: '3', rider: 'Femi K.', fare: '₦3,800', time: 'Yesterday', date: 'May 07', status: 'Completed' },
  { id: '4', rider: 'Chioma O.', fare: '₦2,100', time: 'Yesterday', date: 'May 07', status: 'Completed' },
];

export default function DriverEarnings() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
           <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backIcon}>←</Text>
           </TouchableOpacity>
           <Text style={styles.headerTitle}>Earnings</Text>
           <View style={{ width: 40 }} />
        </View>

        <View style={styles.balanceCard}>
           <LinearGradient colors={['#006400', '#004d00']} style={styles.balanceGradient}>
              <Text style={styles.balanceLabel}>Current Balance</Text>
              <Text style={styles.balanceAmount}>₦42,500.00</Text>
              <TouchableOpacity style={styles.withdrawBtn}><Text style={styles.withdrawText}>Withdraw to Bank</Text></TouchableOpacity>
           </LinearGradient>
        </View>

        <View style={styles.statsRow}>
           <View style={styles.statBox}><Text style={styles.statVal}>12</Text><Text style={styles.statLab}>Trips Today</Text></View>
           <View style={styles.statDivider} />
           <View style={styles.statBox}><Text style={styles.statVal}>₦8,450</Text><Text style={styles.statLab}>Earned Today</Text></View>
        </View>

        <View style={styles.tripsSection}>
           <Text style={styles.sectionTitle}>Recent Trips</Text>
           {RECENT_TRIPS.map((trip) => (
             <View key={trip.id} style={styles.tripItem}>
                <View style={styles.tripInfo}>
                   <Text style={styles.tripRider}>{trip.rider}</Text>
                   <Text style={styles.tripDate}>{trip.date} · {trip.time}</Text>
                </View>
                <View style={styles.tripFareBox}>
                   <Text style={styles.tripFare}>{trip.fare}</Text>
                   <Text style={styles.tripStatus}>{trip.status}</Text>
                </View>
             </View>
           ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 20, color: '#333' },
  headerTitle: { fontSize: 20, fontWeight: '800' },

  balanceCard: { padding: 20 },
  balanceGradient: { padding: 25, borderRadius: 24, alignItems: 'center' },
  balanceLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '600' },
  balanceAmount: { color: '#FFF', fontSize: 32, fontWeight: '900', marginVertical: 10 },
  withdrawBtn: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 12 },
  withdrawText: { color: '#FFF', fontSize: 13, fontWeight: '700' },

  statsRow: { flexDirection: 'row', backgroundColor: '#FFF', marginHorizontal: 20, borderRadius: 20, padding: 20 },
  statBox: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: '800', color: '#006400' },
  statLab: { fontSize: 12, color: '#888', marginTop: 4 },
  statDivider: { width: 1, height: '100%', backgroundColor: '#F0F0F0' },

  tripsSection: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#333', marginBottom: 20 },
  tripItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFF', padding: 18, borderRadius: 20, marginBottom: 12 },
  tripRider: { fontSize: 16, fontWeight: '700' },
  tripDate: { fontSize: 12, color: '#AAA', marginTop: 4 },
  tripFareBox: { alignItems: 'flex-end' },
  tripFare: { fontSize: 16, fontWeight: '800', color: '#006400' },
  tripStatus: { fontSize: 10, color: '#27AE60', fontWeight: '700' },
});
