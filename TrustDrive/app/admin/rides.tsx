'use client';

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const recentRides = [
    { id: 'TD-9123', origin: 'Ikeja', destination: 'Victoria Island', status: 'Completed', fare: '₦3,400' },
    { id: 'TD-9135', origin: 'Yaba', destination: 'Lekki', status: 'In progress', fare: '₦2,100' },
    { id: 'TD-9147', origin: 'Garki', destination: 'Maitama', status: 'Waiting', fare: '₦4,250' },
    { id: 'TD-9159', origin: 'Jabi', destination: 'Wuse 2', status: 'Cancelled', fare: '₦0' },
];

export default function AdminRides() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <Text style={styles.title}>Ride Activity</Text>
                <Text style={styles.subtitle}>Monitor the latest trips and operational status.</Text>

                {recentRides.map((ride) => (
                    <View key={ride.id} style={styles.rideCard}>
                        <View style={styles.rideRow}>
                            <Text style={styles.rideId}>{ride.id}</Text>
                            <Text style={[styles.statusBadge, ride.status === 'Completed' ? styles.statusCompleted : ride.status === 'In progress' ? styles.statusInProgress : ride.status === 'Cancelled' ? styles.statusCancelled : styles.statusWaiting]}>{ride.status}</Text>
                        </View>
                        <Text style={styles.locationText}>{ride.origin} → {ride.destination}</Text>
                        <View style={styles.bottomRow}>
                            <Text style={styles.fareText}>{ride.fare}</Text>
                            <Text style={styles.detailsText}>View details</Text>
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
    rideCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 4,
    },
    rideRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    rideId: {
        fontWeight: '700',
        fontSize: 16,
        color: '#111827',
    },
    statusBadge: {
        paddingVertical: 4,
        paddingHorizontal: 10,
        borderRadius: 999,
        fontSize: 12,
        fontWeight: '700',
        color: '#fff',
    },
    statusCompleted: {
        backgroundColor: '#16a34a',
    },
    statusInProgress: {
        backgroundColor: '#f59e0b',
    },
    statusCancelled: {
        backgroundColor: '#dc2626',
    },
    statusWaiting: {
        backgroundColor: '#2563eb',
    },
    locationText: {
        marginTop: 14,
        fontSize: 15,
        color: '#334155',
    },
    bottomRow: {
        marginTop: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    fareText: {
        fontWeight: '700',
        fontSize: 16,
        color: '#0f172a',
    },
    detailsText: {
        fontSize: 14,
        color: '#2563eb',
    },
});
