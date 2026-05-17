'use client';

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { usePreventScreenCapture } from 'expo-screen-capture';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';
import * as DocumentPicker from 'expo-document-picker';
import { verificationService } from '@/services/verificationService';

type KYCStep = 'selfie' | 'documents';

export default function KYCScreen() {
  usePreventScreenCapture();
  const [step, setStep] = useState<KYCStep>('selfie');
  const [isVerifying, setIsVerifying] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [license, setLicense] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [insurance, setInsurance] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>We need your permission to show the camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionBtn}>
          <Text style={styles.permissionBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photoData = await cameraRef.current.takePictureAsync();
        if (photoData) {
          setPhoto(photoData.uri);
          setTimeout(() => setStep('documents'), 1500); // Auto-advance
        }
      } catch (e) {
        console.error(e);
        Alert.alert('Error', 'Failed to take picture');
      }
    }
  };

  const pickDocument = async (type: 'license' | 'insurance') => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        if (type === 'license') setLicense(result.assets[0]);
        else setInsurance(result.assets[0]);
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Identity Verification</Text>
      </View>

      <View style={styles.content}>
        {/* Step Indicator */}
        <View style={styles.stepRow}>
          <View style={[styles.stepDot, styles.stepDotActive]} />
          <View style={[styles.stepLine, step === 'documents' && styles.stepLineActive]} />
          <View style={[styles.stepDot, step === 'documents' && styles.stepDotActive]} />
        </View>

        {step === 'selfie' ? (
          <>
            <Text style={styles.infoText}>
              Please take a clear selfie to verify your identity. This helps us keep TrustDrive safe for everyone.
            </Text>

            <View style={styles.cameraWrapper}>
              {photo ? (
                <Image source={{ uri: photo }} style={styles.preview} />
              ) : (
                <CameraView style={styles.camera} facing="front" ref={cameraRef} />
              )}
              <View style={styles.overlay}>
                <View style={styles.faceGuide} />
              </View>
            </View>

            {photo ? (
              <View style={styles.actionRow}>
                <TouchableOpacity onPress={() => setPhoto(null)} style={styles.retakeBtn}>
                  <Text style={styles.retakeBtnText}>Retake</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setStep('documents')} style={styles.submitBtn}>
                  <LinearGradient colors={[Colors.brand.primary, '#00C853']} style={styles.submitGradient}>
                    <Text style={styles.submitText}>Continue →</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity onPress={takePicture} style={styles.captureBtn}>
                <View style={styles.captureBtnOuter}>
                  <View style={styles.captureBtnInner} />
                </View>
              </TouchableOpacity>
            )}
          </>
        ) : (
          <View style={styles.documentSection}>
            <Text style={styles.infoText}>
              Upload your vehicle documents to complete the driver onboarding process.
            </Text>

            {/* License Upload */}
            <TouchableOpacity onPress={() => pickDocument('license')} style={styles.docPicker}>
              <View style={styles.docPickerIcon}>
                <Text style={styles.docEmoji}>🪪</Text>
              </View>
              <View style={styles.docPickerInfo}>
                <Text style={styles.docLabel}>Driver's License</Text>
                <Text style={styles.docSub}>{license ? license.name : 'Select PDF or Image'}</Text>
              </View>
              {license && <Text style={styles.checkIcon}>✅</Text>}
            </TouchableOpacity>

            {/* Insurance Upload */}
            <TouchableOpacity onPress={() => pickDocument('insurance')} style={styles.docPicker}>
              <View style={styles.docPickerIcon}>
                <Text style={styles.docEmoji}>🛡️</Text>
              </View>
              <View style={styles.docPickerInfo}>
                <Text style={styles.docLabel}>Vehicle Insurance</Text>
                <Text style={styles.docSub}>{insurance ? insurance.name : 'Select PDF or Image'}</Text>
              </View>
              {insurance && <Text style={styles.checkIcon}>✅</Text>}
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={async () => {
                setIsVerifying(true);
                await verificationService.verifyDocument(license!.uri);
                setIsVerifying(false);
                router.replace('/(tabs)/account');
              }} 
              style={[styles.fullSubmitBtn, (!license || !insurance || isVerifying) && styles.btnDisabled]}
              disabled={!license || !insurance || isVerifying}
            >
              <LinearGradient colors={[Colors.brand.primary, '#00C853']} style={styles.submitGradient}>
                <Text style={styles.submitText}>
                  {isVerifying ? 'Vision AI Analyzing...' : 'Complete Verification'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EEEEEE',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#0A0A0A' },

  content: { flex: 1, padding: 20, alignItems: 'center' },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },

  cameraWrapper: {
    width: '100%',
    aspectRatio: 3 / 4,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#000',
    position: 'relative',
  },
  camera: { flex: 1 },
  preview: { flex: 1 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  faceGuide: {
    width: '70%',
    height: '60%',
    borderRadius: 150,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
    borderStyle: 'dashed',
  },

  captureBtn: {
    marginTop: 40,
  },
  captureBtnOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureBtnInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.brand.primary,
  },

  actionRow: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 12,
    width: '100%',
  },
  retakeBtn: {
    flex: 1,
    height: 56,
    borderRadius: BorderRadius.xl,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  retakeBtnText: { fontSize: 16, fontWeight: '700', color: '#666' },
  submitBtn: {
    flex: 2,
    height: 56,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  submitGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: { fontSize: 16, fontWeight: '800', color: '#FFF' },

  permissionBtnText: { color: '#FFF', fontWeight: '700' },

  stepRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 30, gap: 4 },
  stepDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#DDD' },
  stepDotActive: { backgroundColor: Colors.brand.primary },
  stepLine: { width: 40, height: 2, backgroundColor: '#EEE' },
  stepLineActive: { backgroundColor: Colors.brand.primary },

  documentSection: { width: '100%', gap: 16 },
  docPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  docPickerIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  docEmoji: { fontSize: 20 },
  docPickerInfo: { flex: 1 },
  docLabel: { fontSize: 15, fontWeight: '700', color: '#0A0A0A' },
  docSub: { fontSize: 12, color: '#888', marginTop: 2 },
  checkIcon: { fontSize: 18 },
  fullSubmitBtn: { width: '100%', height: 56, borderRadius: BorderRadius.xl, overflow: 'hidden', marginTop: 20 },
  btnDisabled: { opacity: 0.5 },
});
