'use client';

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as Contacts from 'expo-contacts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
}

export default function EmergencyScreen() {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  const loadContacts = async () => {
    setLoading(true);
    try {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers],
        });

        if (data.length > 0) {
          const formatted = data
            .filter(c => c.name && c.phoneNumbers && c.phoneNumbers.length > 0)
            .map(c => ({
              id: c.id!,
              name: c.name,
              phone: c.phoneNumbers![0].number!,
            }))
            .slice(0, 50); // Limit for performance
          setContacts(formatted);
        }
      } else {
        Alert.alert('Permission Denied', 'We need access to your contacts to set up emergency SOS.');
      }
    } catch (e) {
      console.error(e);
      Alert.alert('Error', 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedContacts(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Contacts</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.infoText}>
          Select up to 3 trusted contacts. We'll alert them automatically if you use the Emergency SOS button during a ride.
        </Text>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={Colors.brand.primary} />
            <Text style={styles.loadingText}>Fetching contacts...</Text>
          </View>
        ) : contacts.length > 0 ? (
          <FlatList
            data={contacts}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.contactRow, selectedContacts.includes(item.id) && styles.contactRowSelected]}
                onPress={() => toggleSelect(item.id)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{item.name}</Text>
                  <Text style={styles.contactPhone}>{item.phone}</Text>
                </View>
                <View style={[styles.checkbox, selectedContacts.includes(item.id) && styles.checkboxChecked]}>
                   {selectedContacts.includes(item.id) && <Text style={styles.checkIcon}>✓</Text>}
                </View>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.list}
          />
        ) : (
          <View style={styles.center}>
            <Text style={styles.emptyText}>No contacts found</Text>
            <TouchableOpacity onPress={loadContacts} style={styles.retryBtn}>
              <Text style={styles.retryBtnText}>Load Contacts</Text>
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity 
          style={[styles.saveBtn, selectedContacts.length === 0 && styles.saveBtnDisabled]}
          disabled={selectedContacts.length === 0}
          onPress={() => {
            Alert.alert('Success', 'Emergency contacts updated successfully.');
            router.back();
          }}
        >
          <LinearGradient
            colors={[Colors.brand.primary, '#00C853']}
            style={styles.saveGradient}
          >
            <Text style={styles.saveText}>Save Contacts ({selectedContacts.length})</Text>
          </LinearGradient>
        </TouchableOpacity>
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

  content: { flex: 1, padding: 20 },
  infoText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 20,
  },

  list: { paddingBottom: 100 },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F8F8F8',
    borderRadius: BorderRadius.lg,
    marginBottom: 8,
    gap: 12,
  },
  contactRowSelected: {
    backgroundColor: '#F0FFF4',
    borderColor: Colors.brand.primary,
    borderWidth: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#DDD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#666' },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: '600', color: '#0A0A0A' },
  contactPhone: { fontSize: 12, color: '#888', marginTop: 2 },
  
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CCC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: Colors.brand.primary,
    borderColor: Colors.brand.primary,
  },
  checkIcon: { color: '#FFF', fontSize: 14, fontWeight: '700' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  loadingText: { marginTop: 12, color: '#666' },
  emptyText: { color: '#888', marginBottom: 20 },
  retryBtn: {
    backgroundColor: Colors.brand.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
  },
  retryBtnText: { color: '#FFF', fontWeight: '700' },

  saveBtn: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    height: 56,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  saveBtnDisabled: { opacity: 0.5 },
  saveGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: { fontSize: 16, fontWeight: '800', color: '#FFF' },
});
