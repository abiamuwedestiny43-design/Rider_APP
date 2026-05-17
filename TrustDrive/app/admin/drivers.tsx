'use client';

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const drivers = [
    { name: 'Chinelo A.', status: 'Online', vehicle: 'Toyota Corolla', rating: '4.9' },
    { name: 'Emeka O.', status: 'On trip', vehicle: 'Kia Rio', rating: '4.8' },
    { name: 'Aisha M.', status: 'Offline', vehicle: 'Hyundai Accent', rating: '4.7' },
    { name: 'Tunde K.', status: 'Online', vehicle: 'Honda Civic', rating: '4.9' },
];

export default function AdminDrivers() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <Text style={styles.title}>Driver Management</Text>
                <Text style={styles.subtitle}>Review partner status, ratings, and active fleet coverage.</Text>

                {drivers.map((driver) => (
                    <View key={driver.name} style={styles.driverCard}>
                        <View style={styles.headerRow}>
                            <Text style={styles.driverName}>{driver.name}</Text>
                            <Text style={[styles.statusChip, driver.status === 'Online' ? styles.online : driver.status === 'On trip' ? styles.onTrip : styles.offline]}>{driver.status}</Text>
                        </View>
                        <Text style={styles.vehicleText}>{driver.vehicle}</Text>
                        <View style={styles.footerRow}>
                            <Text style={styles.ratingText}>⭐ {driver.rating}</Text>
                            <Text style={styles.reviewText}>Review profile</Text>
                        </View>
                    </View>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    scroll: {
        flex: 1,
    },
    content: {
        padding: 20,
        gap: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        marginTop: 6,
        fontSize: 15,
        color: '#64748b',
    },
    driverCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 4,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    driverName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    statusChip: {
        paddingVertical: 5,
        paddingHorizontal: 12,
        borderRadius: 999,
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    online: {
        backgroundColor: '#16a34a',
    },
    onTrip: {
        backgroundColor: '#f59e0b',
    },
    offline: {
        backgroundColor: '#6b7280',
    },
    vehicleText: {
        marginTop: 14,
        fontSize: 15,
        color: '#334155',
    },
    footerRow: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    ratingText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#0f172a',
    },
    reviewText: {
        fontSize: 14,
        color: '#2563eb',
    },
});
