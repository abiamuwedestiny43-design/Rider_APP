'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';

const DOC_TYPES = [
  { id: 'license', title: "Driver's License", description: 'Front and back clear photos' },
  { id: 'insurance', title: 'Vehicle Insurance', description: 'Valid policy document' },
  { id: 'nin', title: 'National Identity (NIN)', description: 'Government issued ID card' },
  { id: 'vehicle_photo', title: 'Vehicle Front View', description: 'Clear photo with license plate' },
];

export default function CaptainKYC() {
  const [uploaded, setUploaded] = useState<string[]>([]);

  const handleUpload = (id: string) => {
    // Simulate upload
    setUploaded([...uploaded, id]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
           <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backIcon}>←</Text>
           </TouchableOpacity>
           <Text style={styles.headerTitle}>Captain KYC</Text>
        </View>

        <View style={styles.introBox}>
           <Text style={styles.introTitle}>Verify your identity</Text>
           <Text style={styles.introSub}>To start earning with TrustDrive, we need to verify your documents. This usually takes less than 24 hours.</Text>
        </View>

        <View style={styles.docList}>
           {DOC_TYPES.map((doc) => (
             <TouchableOpacity 
               key={doc.id} 
               style={styles.docItem}
               onPress={() => handleUpload(doc.id)}
             >
                <View style={styles.docIconBox}>
                   <Text style={styles.docEmoji}>📄</Text>
                </View>
                <View style={styles.docInfo}>
                   <Text style={styles.docTitle}>{doc.title}</Text>
                   <Text style={styles.docDesc}>{doc.description}</Text>
                </View>
                <View style={styles.statusBox}>
                   {uploaded.includes(doc.id) ? (
                     <Text style={styles.statusDone}>✅ Done</Text>
                   ) : (
                     <Text style={styles.statusPending}>Upload</Text>
                   )}
                </View>
             </TouchableOpacity>
           ))}
        </View>

        <TouchableOpacity 
          style={[styles.submitBtn, uploaded.length < 4 && styles.submitBtnDisabled]}
          disabled={uploaded.length < 4}
          onPress={() => {
            alert('Documents submitted! We will notify you once verified.');
            router.back();
          }}
        >
           <Text style={styles.submitText}>Submit for Verification</Text>
        </TouchableOpacity>

        <Text style={styles.privacyNote}>🔒 Your data is encrypted and used only for verification purposes according to our Privacy Policy.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  scroll: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', padding: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F5F5F5', alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 20, fontWeight: '800' },
  headerTitle: { fontSize: 20, fontWeight: '900', marginLeft: 20 },

  introBox: { padding: 25 },
  introTitle: { fontSize: 24, fontWeight: '900', color: '#000' },
  introSub: { fontSize: 15, color: '#666', marginTop: 10, lineHeight: 22 },

  docList: { padding: 20 },
  docItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F8F9FA', padding: 18, borderRadius: 20, marginBottom: 15, borderWidth: 1, borderColor: '#EEE' },
  docIconBox: { width: 50, height: 50, borderRadius: 15, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  docEmoji: { fontSize: 24 },
  docInfo: { flex: 1, marginLeft: 15 },
  docTitle: { fontSize: 16, fontWeight: '800', color: '#333' },
  docDesc: { fontSize: 12, color: '#888', marginTop: 2 },
  statusBox: { marginLeft: 10 },
  statusDone: { color: '#27AE60', fontWeight: '800', fontSize: 13 },
  statusPending: { color: '#006400', fontWeight: '800', fontSize: 13 },

  submitBtn: { margin: 20, height: 60, backgroundColor: '#006400', borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  submitBtnDisabled: { backgroundColor: '#CCC' },
  submitText: { color: '#FFF', fontSize: 18, fontWeight: '900' },
  privacyNote: { textAlign: 'center', fontSize: 11, color: '#AAA', paddingHorizontal: 40, marginTop: 10 },
});
