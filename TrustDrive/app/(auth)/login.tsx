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
import * as AppleAuthentication from 'expo-apple-authentication';
import { Colors, BorderRadius, NigeriaConfig } from '@/constants/Colors';
import { SecurityService } from '@/services/securityService';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [isAppleAvailable, setIsAppleAvailable] = useState(false);

  React.useEffect(() => {
    AppleAuthentication.isAvailableAsync().then(setIsAppleAvailable);
  }, []);

  const handleContinue = () => {
    if (phone.length >= 10) {
      router.push('/(auth)/verify');
    }
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#1A1A1A']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {/* Logo */}
            <View style={styles.logoSection}>
              <View style={styles.logoBox}>
                <Text style={styles.logoIcon}>🚗</Text>
              </View>
              <Text style={styles.appName}>TrustDrive</Text>
              <Text style={styles.tagline}>Nigeria's Trusted Ride-Sharing App</Text>
            </View>

            {/* Form Card */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Welcome back 👋</Text>
              <Text style={styles.cardSub}>Enter your phone number to continue</Text>

              {/* Phone Input */}
              <View style={styles.phoneRow}>
                <View style={styles.dialCode}>
                  <Text style={styles.flagEmoji}>🇳🇬</Text>
                  <Text style={styles.dialCodeText}>+234</Text>
                </View>
                <TextInput
                  style={styles.phoneInput}
                  placeholder="800 000 0000"
                  placeholderTextColor="#BBBBBB"
                  keyboardType="phone-pad"
                  value={phone}
                  onChangeText={setPhone}
                  maxLength={11}
                />
              </View>

              {/* CTA */}
              <TouchableOpacity
                style={[styles.ctaBtn, phone.length < 10 && styles.ctaBtnDisabled]}
                onPress={handleContinue}
                disabled={phone.length < 10}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={phone.length >= 10 ? ['#006400', '#00C853'] : ['#555', '#555']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.ctaGradient}
                >
                  <Text style={styles.ctaText}>Continue →</Text>
                </LinearGradient>
              </TouchableOpacity>

              <Text style={styles.terms}>
                By continuing, you agree to TrustDrive's{' '}
                <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                <Text style={styles.termsLink}>Privacy Policy</Text>
              </Text>
            </View>

            {/* Apple Auth */}
            {isAppleAvailable && (
              <View style={styles.appleSection}>
                <View style={styles.dividerRow}>
                  <View style={styles.dividerLine} />
                  <Text style={styles.dividerText}>or</Text>
                  <View style={styles.dividerLine} />
                </View>

                <AppleAuthentication.AppleAuthenticationButton
                  buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
                  buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
                  cornerRadius={BorderRadius.xl}
                  style={styles.appleBtn}
                  onPress={async () => {
                    try {
                      const credential = await AppleAuthentication.signInAsync({
                        requestedScopes: [
                          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
                          AppleAuthentication.AppleAuthenticationScope.EMAIL,
                        ],
                      });
                      // Securely store user identifier
                      await SecurityService.saveAuthToken(credential.user);
                      router.replace('/(tabs)');
                    } catch (e: any) {
                      if (e.code !== 'ERR_REQUEST_CANCELED') {
                        console.error('Apple Sign-In Error:', e);
                      }
                    }
                  }}
                />
              </View>
            )}

            {/* Sign Up Link */}
            <TouchableOpacity
              style={styles.signUpRow}
              onPress={() => router.push('/(auth)/register')}
            >
              <Text style={styles.signUpText}>
                New to TrustDrive?{' '}
                <Text style={styles.signUpLink}>Create an account</Text>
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
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, paddingBottom: 40 },

  logoSection: { alignItems: 'center', marginBottom: 32 },
  logoBox: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius['2xl'],
    backgroundColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  logoIcon: { fontSize: 36 },
  appName: { fontSize: 32, fontWeight: '900', color: '#FFFFFF', letterSpacing: -0.5 },
  tagline: { fontSize: 14, color: 'rgba(255,255,255,0.6)', marginTop: 4 },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius['2xl'],
    padding: 24,
    marginBottom: 20,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: '#0A0A0A', marginBottom: 6 },
  cardSub: { fontSize: 14, color: '#888', marginBottom: 20 },

  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: 20,
  },
  dialCode: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: '#F6F6F6',
    borderRightWidth: 1,
    borderRightColor: '#E0E0E0',
  },
  flagEmoji: { fontSize: 18 },
  dialCodeText: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  phoneInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 16,
    color: '#0A0A0A',
    fontWeight: '500',
  },

  ctaBtn: { borderRadius: BorderRadius.xl, overflow: 'hidden', marginBottom: 16 },
  ctaBtnDisabled: { opacity: 0.5 },
  ctaGradient: { paddingVertical: 16, alignItems: 'center' },
  ctaText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },

  terms: { fontSize: 12, color: '#888', textAlign: 'center', lineHeight: 18 },
  termsLink: { color: Colors.brand.primary, fontWeight: '600' },

  signUpRow: { alignItems: 'center' },
  signUpText: { fontSize: 14, color: 'rgba(255,255,255,0.7)' },
  signUpLink: { color: '#FFD700', fontWeight: '700' },

  appleSection: { marginBottom: 24 },
  appleBtn: { width: '100%', height: 56 },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
    opacity: 0.5,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#FFFFFF' },
  dividerText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
});
