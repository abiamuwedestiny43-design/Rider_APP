'use client';

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { SecurityService } from '@/services/securityService';

const CODE_LENGTH = 6;

export default function VerifyScreen() {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (val: string, idx: number) => {
    const newCode = [...code];
    newCode[idx] = val;
    setCode(newCode);
    if (val && idx < CODE_LENGTH - 1) {
      inputs.current[idx + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !code[idx] && idx > 0) {
      inputs.current[idx - 1]?.focus();
    }
  };

  const isComplete = code.every((d) => d !== '');

  const handleVerify = async () => {
    if (code.length === 4) {
      // Persist mock session token securely
      await SecurityService.saveAuthToken('mock_session_jwt_nigeria_2026');
      router.replace('/(tabs)');
    }
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#1A1A1A']} style={styles.gradient}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.flex}
        >
          <View style={styles.content}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backText}>← Back</Text>
            </TouchableOpacity>

            <Text style={styles.title}>Verify your number</Text>
            <Text style={styles.subtitle}>
              We sent a 6-digit code to your phone via SMS
            </Text>

            {/* OTP Inputs */}
            <View style={styles.otpRow}>
              {code.map((digit, idx) => (
                <TextInput
                  key={idx}
                  ref={(ref) => { inputs.current[idx] = ref; }}
                  style={[styles.otpBox, digit && styles.otpBoxFilled]}
                  value={digit}
                  onChangeText={(val) => handleChange(val.slice(-1), idx)}
                  onKeyPress={(e) => handleKeyPress(e, idx)}
                  keyboardType="number-pad"
                  maxLength={1}
                  textAlign="center"
                  selectionColor={Colors.brand.primaryLight}
                />
              ))}
            </View>

            {/* Resend */}
            <TouchableOpacity style={styles.resendRow}>
              <Text style={styles.resendText}>
                Didn't receive a code?{' '}
                <Text style={styles.resendLink}>Resend SMS</Text>
              </Text>
            </TouchableOpacity>

            {/* Verify Button */}
            <TouchableOpacity
              style={[styles.verifyBtn, !isComplete && styles.verifyBtnDisabled]}
              onPress={handleVerify}
              disabled={!isComplete}
            >
              <LinearGradient
                colors={isComplete ? ['#006400', '#00C853'] : ['#444', '#444']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.verifyGradient}
              >
                <Text style={styles.verifyText}>Verify & Continue</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1 },
  flex: { flex: 1 },
  content: { flex: 1, padding: 24, justifyContent: 'center' },

  backBtn: { marginBottom: 32 },
  backText: { fontSize: 16, color: 'rgba(255,255,255,0.7)', fontWeight: '500' },

  title: { fontSize: 28, fontWeight: '900', color: '#FFFFFF', marginBottom: 10 },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 36, lineHeight: 20 },

  otpRow: { flexDirection: 'row', gap: 10, justifyContent: 'center', marginBottom: 24 },
  otpBox: {
    width: 48,
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: '#2A2A2A',
    borderWidth: 1.5,
    borderColor: '#3A3A3A',
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  otpBoxFilled: {
    borderColor: Colors.brand.primaryLight,
    backgroundColor: '#1A2A1A',
  },

  resendRow: { alignItems: 'center', marginBottom: 32 },
  resendText: { fontSize: 14, color: 'rgba(255,255,255,0.55)' },
  resendLink: { color: '#FFD700', fontWeight: '700' },

  verifyBtn: { borderRadius: BorderRadius.xl, overflow: 'hidden' },
  verifyBtnDisabled: { opacity: 0.5 },
  verifyGradient: { paddingVertical: 17, alignItems: 'center' },
  verifyText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
});
