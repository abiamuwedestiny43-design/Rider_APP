'use client';

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const SAFETY_FEATURES = [
  {
    icon: '🛡️',
    title: 'Route Protection',
    desc: 'Our AI monitors your trip in real-time. If the driver takes a wrong turn, we instantly alert you and recalculate the path.',
  },
  {
    icon: '🚀',
    title: 'Speeding Alerts',
    desc: 'Your safety is priority. We track vehicle speed and notify both you and the captain if limits are exceeded.',
  },
  {
    icon: '🆘',
    title: 'Instant SOS',
    desc: 'One-tap emergency broadcast to local authorities and your trusted contacts with your live GPS location.',
  },
  {
    icon: '🌙',
    title: 'Night Mode Maps',
    desc: 'High-visibility dark maps automatically activate at night to ensure you can track your captain with ease.',
  }
];

export default function SafetyOnboardingScreen() {
  const handleGetStarted = () => {
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={['#000', '#1A1A1A']}
        style={StyleSheet.absoluteFillObject}
      />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
           <Text style={styles.brandTitle}>TRUSTDRIVE</Text>
           <Text style={styles.mainTitle}>Safety Shield</Text>
           <Text style={styles.mainSub}>Your protection is integrated into every kilometer we drive.</Text>
        </View>

        <View style={styles.featuresList}>
          {SAFETY_FEATURES.map((f, i) => (
            <View key={i} style={styles.featureItem}>
               <View style={styles.iconBox}>
                  <Text style={styles.icon}>{f.icon}</Text>
               </View>
               <View style={styles.featureInfo}>
                  <Text style={styles.featureTitle}>{f.title}</Text>
                  <Text style={styles.featureDesc}>{f.desc}</Text>
               </View>
            </View>
          ))}
        </View>

        <View style={styles.footer}>
           <TouchableOpacity style={styles.primaryBtn} onPress={handleGetStarted}>
              <Text style={styles.primaryBtnText}>I Feel Safe, Let's Go</Text>
           </TouchableOpacity>
           <Text style={styles.footerNote}>By continuing, you agree to TrustDrive Safety Protocols.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContent: { padding: 24, paddingBottom: 40 },
  header: { alignItems: 'center', marginBottom: 40, marginTop: 20 },
  brandTitle: { color: Colors.brand.primary, fontSize: 14, fontWeight: '900', letterSpacing: 4, marginBottom: 8 },
  mainTitle: { color: '#FFF', fontSize: 36, fontWeight: '900', textAlign: 'center' },
  mainSub: { color: '#AAA', fontSize: 16, textAlign: 'center', marginTop: 12, lineHeight: 24, paddingHorizontal: 20 },

  featuresList: { gap: 24, marginBottom: 40 },
  featureItem: { flexDirection: 'row', gap: 20, alignItems: 'flex-start' },
  iconBox: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 24 },
  featureInfo: { flex: 1 },
  featureTitle: { color: '#FFF', fontSize: 18, fontWeight: '800', marginBottom: 4 },
  featureDesc: { color: '#888', fontSize: 14, lineHeight: 20 },

  footer: { alignItems: 'center' },
  primaryBtn: { 
    width: '100%', 
    backgroundColor: Colors.brand.primary, 
    height: 64, 
    borderRadius: BorderRadius.xl, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: Colors.brand.primary,
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 20,
  },
  primaryBtnText: { color: '#FFF', fontSize: 18, fontWeight: '900' },
  footerNote: { color: '#555', fontSize: 12, textAlign: 'center' },
});
