'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing } from '@/constants/Colors';

type Filter = 'All' | 'Rides' | 'Deliveries';

const ACTIVITY_DATA = [
  {
    id: '1',
    type: 'Ride',
    icon: '🚗',
    route: 'Lagos Island → Victoria Island',
    date: 'Today, 10:45 AM',
    amount: '₦1,200',
    status: 'completed',
    driver: 'Emeka A.',
    rating: 5,
  },
  {
    id: '2',
    type: 'Ride',
    icon: '🚙',
    route: 'Ikeja → Lekki Phase 1',
    date: 'Yesterday, 3:20 PM',
    amount: '₦2,800',
    status: 'completed',
    driver: 'Bola K.',
    rating: 4,
  },
  {
    id: '3',
    type: 'Delivery',
    icon: '📦',
    route: 'Yaba → Surulere',
    date: 'May 5, 11:00 AM',
    amount: '₦600',
    status: 'completed',
    driver: 'Chidi O.',
    rating: 5,
  },
  {
    id: '4',
    type: 'Ride',
    icon: '🚗',
    route: 'Ojota → Oshodi',
    date: 'May 3, 8:15 AM',
    amount: '₦950',
    status: 'cancelled',
    driver: null,
    rating: null,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <View style={styles.stars}>
    {[1, 2, 3, 4, 5].map((i) => (
      <Text key={i} style={[styles.star, i <= rating && styles.starFilled]}>
        ★
      </Text>
    ))}
  </View>
);

export default function ActivityScreen() {
  const [filter, setFilter] = useState<Filter>('All');

  const filtered =
    filter === 'All'
      ? ACTIVITY_DATA
      : ACTIVITY_DATA.filter((a) =>
          filter === 'Rides' ? a.type === 'Ride' : a.type === 'Delivery'
        );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Activity</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Summary Stats */}
        <LinearGradient
          colors={[Colors.brand.primary, Colors.brand.primaryDark]}
          style={styles.statsCard}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.statItem}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Trips</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>₦18,400</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </View>
        </LinearGradient>

        {/* Filter Chips */}
        <View style={styles.filters}>
          {(['All', 'Rides', 'Deliveries'] as Filter[]).map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.chip, filter === f && styles.chipActive]}
              onPress={() => setFilter(f)}
            >
              <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent History</Text>
        {filtered.map((item) => (
          <TouchableOpacity key={item.id} style={styles.tripCard} activeOpacity={0.85}>
            {/* Icon + Route */}
            <View style={styles.tripTop}>
              <View style={styles.tripIconBox}>
                <Text style={styles.tripIcon}>{item.icon}</Text>
              </View>
              <View style={styles.tripInfo}>
                <Text style={styles.tripRoute} numberOfLines={1}>{item.route}</Text>
                <Text style={styles.tripDate}>{item.date}</Text>
              </View>
              <View style={styles.tripRight}>
                <Text style={styles.tripAmount}>{item.amount}</Text>
                <View
                  style={[
                    styles.statusBadge,
                    item.status === 'cancelled' && styles.statusBadgeCancelled,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      item.status === 'cancelled' && styles.statusTextCancelled,
                    ]}
                  >
                    {item.status === 'completed' ? 'Completed' : 'Cancelled'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Rating + Actions */}
            {item.status === 'completed' && (
              <View style={styles.tripBottom}>
                <View style={styles.driverRow}>
                  <Text style={styles.driverLabel}>Driver: </Text>
                  <Text style={styles.driverName}>{item.driver}</Text>
                  {item.rating !== null && <StarRating rating={item.rating} />}
                </View>
                <TouchableOpacity style={styles.rebookBtn}>
                  <Text style={styles.rebookText}>Rebook</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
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
  filters: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: '#F2F2F2',
  },
  chipActive: { backgroundColor: '#0A0A0A' },
  chipText: { fontSize: 13, fontWeight: '600', color: '#555' },
  chipTextActive: { color: '#FFFFFF' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 100 },
  tripCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: BorderRadius.xl,
    padding: 16,
    marginBottom: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#EEEEEE',
  },
  tripTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  tripIconBox: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: '#F0F0F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripIcon: { fontSize: 20 },
  tripInfo: { flex: 1 },
  tripRoute: { fontSize: 14, fontWeight: '600', color: '#0A0A0A' },
  tripDate: { fontSize: 12, color: '#888', marginTop: 3 },
  tripRight: { alignItems: 'flex-end', gap: 4 },
  tripAmount: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    backgroundColor: '#E8F5E9',
  },
  statusBadgeCancelled: { backgroundColor: '#FFEBEE' },
  statusText: { fontSize: 10, fontWeight: '700', color: Colors.brand.success },
  statusTextCancelled: { color: Colors.brand.error },
  tripBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#EEEEEE',
  },
  driverRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  driverLabel: { fontSize: 12, color: '#888' },
  driverName: { fontSize: 12, fontWeight: '600', color: '#0A0A0A' },
  stars: { flexDirection: 'row', marginLeft: 6 },
  star: { fontSize: 12, color: '#DDD' },
  starFilled: { color: '#FFD700' },
  rebookBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    backgroundColor: '#0A0A0A',
  },
  rebookText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },

  // Stats
  statsCard: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 20,
    borderRadius: BorderRadius['2xl'],
    flexDirection: 'row',
    padding: 24,
    alignItems: 'center',
    shadowColor: Colors.brand.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '900', color: '#FFFFFF' },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: '600' },
  statDivider: { width: 1, height: 40, backgroundColor: 'rgba(255,255,255,0.1)' },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0A0A0A',
    marginHorizontal: 16,
    marginBottom: 16,
  },
});
