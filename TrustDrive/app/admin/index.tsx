'use client';

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const stats = [
    { label: 'Live rides', value: '18' },
    { label: 'Drivers online', value: '124' },
    { label: 'Daily revenue', value: '₦1.2M' },
    { label: 'Pending payouts', value: '₦270k' },
];

const sections = [
    { label: 'Ride activity', route: '/admin/rides', subtitle: 'Track every booking in real time' },
    { label: 'Driver management', route: '/admin/drivers', subtitle: 'Review partners and vehicles' },
    { label: 'App settings', route: '/account', subtitle: 'Update policy, payments & support' },
];

export default function AdminDashboard() {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <Text style={styles.title}>TrustDrive Admin</Text>
                <Text style={styles.subtitle}>Manage operations, drivers, and ride insights across Nigeria.</Text>

                <View style={styles.statsGrid}>
                    {stats.map((item) => (
                        <View key={item.label} style={styles.statCard}>
                            <Text style={styles.statValue}>{item.value}</Text>
                            <Text style={styles.statLabel}>{item.label}</Text>
                        </View>
                    ))}
                </View>

                <View style={styles.sectionList}>
                    {sections.map((section) => (
                        <TouchableOpacity
                            key={section.label}
                            style={styles.sectionCard}
                            onPress={() => router.push(section.route)}
                            activeOpacity={0.8}
                        >
                            <View>
                                <Text style={styles.sectionTitle}>{section.label}</Text>
                                <Text style={styles.sectionSubtitle}>{section.subtitle}</Text>
                            </View>
                            <Text style={styles.sectionChevron}>→</Text>
                        </TouchableOpacity>
                    ))}
                </View>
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
        gap: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#0f172a',
    },
    subtitle: {
        marginTop: 8,
        fontSize: 16,
        color: '#475569',
        lineHeight: 22,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    statCard: {
        flexBasis: '48%',
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 4,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '800',
        color: '#111827',
    },
    statLabel: {
        marginTop: 8,
        fontSize: 14,
        color: '#64748b',
    },
    sectionList: {
        gap: 12,
    },
    sectionCard: {
        backgroundColor: '#ffffff',
        borderRadius: 18,
        padding: 18,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 4,
    },
    sectionTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: '#0f172a',
    },
    sectionSubtitle: {
        marginTop: 6,
        fontSize: 14,
        color: '#64748b',
        maxWidth: 220,
    },
    sectionChevron: {
        fontSize: 22,
        color: '#0f172a',
    },
});
