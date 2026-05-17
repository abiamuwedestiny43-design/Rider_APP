'use client';

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, NigeriaConfig } from '@/constants/Colors';
import { router } from 'expo-router';
import * as Device from 'expo-device';

function loadNotifications() {
  if (typeof window === 'undefined') return null;
  try {
    return require('expo-notifications');
  } catch {
    return null;
  }
}

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      { id: 'profile', icon: '👤', label: 'Personal Information', arrow: true },
      { id: 'security', icon: '🔒', label: 'Security & PIN', arrow: true },
      { id: 'kyc', icon: '🪪', label: 'Verification (KYC)', arrow: true },
    ],
  },
  {
    title: 'Payments',
    items: [
      { id: 'wallet', icon: '💳', label: 'TrustDrive Wallet', arrow: true, badge: '₦4,200' },
      { id: 'payment', icon: '🏦', label: 'Payment Methods', arrow: true },
      { id: 'promo', icon: '🎟️', label: 'Promo Codes', arrow: true },
    ],
  },
  {
    title: 'Preferences',
    items: [
      { id: 'notif', icon: '🔔', label: 'Notifications', toggle: true },
      { id: 'lang', icon: '🌐', label: 'Language', arrow: true, value: 'English' },
      { id: 'dark', icon: '🌙', label: 'Dark Mode', toggle: true },
    ],
  },
  {
    title: 'Support',
    items: [
      { id: 'help', icon: '💬', label: 'Help & Support', arrow: true },
      { id: 'sos', icon: '🆘', label: 'Emergency SOS', arrow: true, danger: true },
      { id: 'about', icon: 'ℹ️', label: 'About TrustDrive', arrow: true },
    ],
  },
];

export default function AccountScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Account</Text>
        </View>

        {/* Profile Card */}
        <LinearGradient
          colors={['#0A0A0A', '#1A1A1A']}
          style={styles.profileCard}
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>TD</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>TrustDrive Rider</Text>
            <Text style={styles.profilePhone}>+234 800 000 0000</Text>
            <View style={styles.profileBadge}>
              <Text style={styles.profileBadgeText}>⭐  4.92 Rating</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Menu Sections */}
        {MENU_SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, idx) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.menuItem,
                    idx < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  activeOpacity={item.toggle ? 1 : 0.75}
                  onPress={() => {
                    if (item.id === 'kyc') router.push('/account/kyc');
                    if (item.id === 'sos') router.push('/account/emergency');
                    if (item.id === 'wallet') router.push('/account/wallet');
                  }}
                >
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <Text
                    style={[
                      styles.menuLabel,
                      (item as any).danger && styles.menuLabelDanger,
                    ]}
                  >
                    {item.label}
                  </Text>
                  <View style={styles.menuRight}>
                    {(item as any).badge && (
                      <Text style={styles.menuBadge}>{(item as any).badge}</Text>
                    )}
                    {(item as any).value && (
                      <Text style={styles.menuValue}>{(item as any).value}</Text>
                    )}
                    {(item as any).toggle ? (
                      <Switch
                        value={false}
                        trackColor={{ false: '#DDD', true: Colors.brand.primary }}
                        thumbColor="#fff"
                        onValueChange={() => { }}
                      />
                    ) : (
                      <Text style={styles.menuArrow}>›</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Sign Out */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={() => router.replace('/(auth)/login')}
        >
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        {/* Test Notification */}
        <TouchableOpacity
          style={styles.testBtn}
          onPress={async () => {
            const notifications = loadNotifications();
            if (!notifications) return;
            await notifications.scheduleNotificationAsync({
              content: {
                title: "Driver Arrived! 🚗",
                body: "Emeka is waiting for you at the pickup point.",
                data: { url: "/ride/tracking" },
              },
              trigger: { seconds: 2 },
            });
          }}
        >
          <Text style={styles.testBtnText}>🔔 Send Test Notification</Text>
        </TouchableOpacity>

        <Text style={styles.version}>
          TrustDrive v1.0.0 · Made for Nigeria 🇳🇬{'\n'}
          {Device.modelName} ({Device.osName} {Device.osVersion})
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 120 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: { fontSize: 26, fontWeight: '800', color: '#0A0A0A' },

  profileCard: {
    margin: 16,
    borderRadius: BorderRadius['2xl'],
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '800', color: '#fff' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 17, fontWeight: '700', color: '#fff' },
  profilePhone: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  profileBadge: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  profileBadgeText: { fontSize: 11, color: '#FFD700', fontWeight: '700' },
  editBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  editBtnText: { fontSize: 13, fontWeight: '600', color: '#fff' },

  section: { paddingHorizontal: 16, marginBottom: 20 },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  sectionCard: {
    backgroundColor: '#F8F8F8',
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  menuItemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEEEEE',
  },
  menuIcon: { fontSize: 20, width: 28, textAlign: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#0A0A0A' },
  menuLabelDanger: { color: Colors.brand.error },
  menuRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  menuBadge: { fontSize: 13, fontWeight: '700', color: Colors.brand.primary },
  menuValue: { fontSize: 13, color: '#888' },
  menuArrow: { fontSize: 22, color: '#CCC', fontWeight: '300' },

  signOutBtn: {
    marginHorizontal: 16,
    marginTop: 4,
    padding: 16,
    borderRadius: BorderRadius.xl,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
  },
  signOutText: { fontSize: 15, fontWeight: '700', color: Colors.brand.error },

  testBtn: {
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: BorderRadius.xl,
    backgroundColor: '#F0F9FF',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  testBtnText: { fontSize: 15, fontWeight: '700', color: '#0284C7' },

  version: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 12,
    color: '#BBBBBB',
  },
});
