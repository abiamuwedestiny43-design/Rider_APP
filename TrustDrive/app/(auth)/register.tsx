'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';

export default function RegisterScreen() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    referral: '',
  });

  const isValid =
    form.firstName.trim().length > 0 &&
    form.lastName.trim().length > 0 &&
    form.phone.length >= 10;

  const update = (key: keyof typeof form, val: string) =>
    setForm((prev) => ({ ...prev, [key]: val }));

  return (
    <LinearGradient colors={['#0A0A0A', '#1A1A1A']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Back */}
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            {/* Logo */}
            <View style={styles.logoRow}>
              <View style={styles.logoBox}>
                <Text style={styles.logoIcon}>🚗</Text>
              </View>
              <View>
                <Text style={styles.appName}>TrustDrive</Text>
                <Text style={styles.tagline}>Create your account</Text>
              </View>
            </View>

            {/* Form Card */}
            <View style={styles.card}>
              {/* Name Row */}
              <View style={styles.row}>
                <View style={[styles.inputWrap, { flex: 1 }]}>
                  <Text style={styles.label}>First Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Chidi"
                    placeholderTextColor="#BBB"
                    value={form.firstName}
                    onChangeText={(v) => update('firstName', v)}
                  />
                </View>
                <View style={[styles.inputWrap, { flex: 1 }]}>
                  <Text style={styles.label}>Last Name</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="Okonkwo"
                    placeholderTextColor="#BBB"
                    value={form.lastName}
                    onChangeText={(v) => update('lastName', v)}
                  />
                </View>
              </View>

              {/* Email */}
              <View style={styles.inputWrap}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  placeholder="chidi@email.com"
                  placeholderTextColor="#BBB"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={form.email}
                  onChangeText={(v) => update('email', v)}
                />
              </View>

              {/* Phone */}
              <View style={styles.inputWrap}>
                <Text style={styles.label}>Phone Number</Text>
                <View style={styles.phoneRow}>
                  <View style={styles.dialCode}>
                    <Text style={styles.flagEmoji}>🇳🇬</Text>
                    <Text style={styles.dialCodeText}>+234</Text>
                  </View>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="800 000 0000"
                    placeholderTextColor="#BBB"
                    keyboardType="phone-pad"
                    value={form.phone}
                    onChangeText={(v) => update('phone', v)}
                    maxLength={11}
                  />
                </View>
              </View>

              {/* Referral */}
              <View style={styles.inputWrap}>
                <Text style={styles.label}>Referral Code (Optional)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g. TRUST2024"
                  placeholderTextColor="#BBB"
                  autoCapitalize="characters"
                  value={form.referral}
                  onChangeText={(v) => update('referral', v)}
                />
              </View>

              {/* CTA */}
              <TouchableOpacity
                style={[styles.ctaBtn, !isValid && styles.ctaBtnDisabled]}
                onPress={() => router.replace('/(auth)/verify')}
                disabled={!isValid}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={isValid ? ['#006400', '#00C853'] : ['#444', '#444']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.ctaGradient}
                >
                  <Text style={styles.ctaText}>Create Account →</Text>
                </LinearGradient>
              </TouchableOpacity>

              <Text style={styles.terms}>
                By registering, you agree to TrustDrive's{' '}
                <Text style={styles.termsLink}>Terms</Text> &{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </View>

            {/* Login Link */}
            <TouchableOpacity
              style={styles.loginRow}
              onPress={() => router.replace('/(auth)/login')}
            >
              <Text style={styles.loginText}>
                Already have an account?{' '}
                <Text style={styles.loginLink}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1 },
  flex: { flex: 1 },
  content: { padding: 24, paddingBottom: 48 },

  backBtn: { marginBottom: 24 },
  backText: { fontSize: 16, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },

  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 28,
  },
  logoBox: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoIcon: { fontSize: 24 },
  appName: { fontSize: 22, fontWeight: '900', color: '#FFF' },
  tagline: { fontSize: 13, color: 'rgba(255,255,255,0.55)', marginTop: 2 },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius['2xl'],
    padding: 24,
    marginBottom: 20,
  },

  row: { flexDirection: 'row', gap: 12 },

  inputWrap: { marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '700', color: '#555', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0A0A0A',
    backgroundColor: '#FAFAFA',
  },

  phoneRow: {
    flexDirection: 'row',
    borderWidth: 1.5,
    borderColor: '#E8E8E8',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  dialCode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#F2F2F2',
    borderRightWidth: 1,
    borderRightColor: '#E8E8E8',
  },
  flagEmoji: { fontSize: 16 },
  dialCodeText: { fontSize: 14, fontWeight: '700', color: '#0A0A0A' },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0A0A0A',
  },

  ctaBtn: { borderRadius: BorderRadius.xl, overflow: 'hidden', marginBottom: 16 },
  ctaBtnDisabled: { opacity: 0.5 },
  ctaGradient: { paddingVertical: 16, alignItems: 'center' },
  ctaText: { fontSize: 16, fontWeight: '800', color: '#FFF' },

  terms: { fontSize: 11, color: '#999', textAlign: 'center', lineHeight: 17 },
  termsLink: { color: Colors.brand.primary, fontWeight: '600' },

  loginRow: { alignItems: 'center' },
  loginText: { fontSize: 14, color: 'rgba(255,255,255,0.65)' },
  loginLink: { color: '#FFD700', fontWeight: '700' },
});
