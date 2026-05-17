'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { nigeriaService, LocationResult } from '@/services/nigeriaService';
import { Market } from '@/constants/NigeriaData';
import * as Location from 'expo-location';
import { locationService } from '@/services/locationService';

export default function DestinationScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationResult[]>([]);
  const [isLocating, setIsLocating] = useState(false);

  const handleSearch = (text: string) => {
    setQuery(text);
    if (text.length > 1) {
      const searchResults = nigeriaService.searchLocations(text);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  };

  const selectDestination = (item: LocationResult) => {
    router.push({
      pathname: '/ride/select',
      params: {
        destName: item.label,
        destState: item.state,
        destLat: item.coords.lat,
        destLng: item.coords.lng
      }
    });
  };

  const useCurrentLocation = async () => {
    setIsLocating(true);
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      alert('Permission to access location was denied');
      setIsLocating(false);
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({});
      const address = await locationService.reverseGeocode(
        location.coords.latitude,
        location.coords.longitude
      );

      setIsLocating(false);
      router.push({
        pathname: '/ride/select',
        params: {
          pickupLat: location.coords.latitude,
          pickupLng: location.coords.longitude,
          pickupName: address
        }
      });
    } catch (e) {
      console.error(e);
      setIsLocating(false);
      alert('Failed to get your current location');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Where to?</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.inputWrapper}>
          <View style={styles.dot} />
          <TextInput
            style={styles.input}
            placeholder="Search state, city, community or street in Nigeria..."
            value={query}
            onChangeText={handleSearch}
            autoFocus
          />
        </View>
      </View>

      {results.length > 0 ? (
        <FlatList
          data={results}
          keyExtractor={(item) => `${item.type}-${item.state}-${item.label}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultItem}
              onPress={() => selectDestination(item)}
            >
              <View style={styles.resultIconBox}>
                <Text style={styles.resultIcon}>📍</Text>
              </View>
              <View style={styles.resultTextWrapper}>
                <View style={styles.resultTitleRow}>
                  <Text style={styles.cityName}>{item.label}</Text>
                  <Text style={styles.locationType}>{item.type}</Text>
                </View>
                <Text style={styles.stateName}>{item.detail}</Text>
              </View>
            </TouchableOpacity>
          )}
          style={styles.resultsList}
        />
      ) : (
        <ScrollView style={styles.popularSection}>
          <TouchableOpacity
            style={[styles.currentLocBtn, isLocating && { opacity: 0.7 }]}
            onPress={useCurrentLocation}
            disabled={isLocating}
          >
            <View style={styles.currentLocIconBox}>
              <Text style={styles.currentLocIcon}>{isLocating ? '⌛' : '🎯'}</Text>
            </View>
            <Text style={styles.currentLocText}>
              {isLocating ? 'Locating...' : 'Use Current Location'}
            </Text>
          </TouchableOpacity>

          <View style={styles.savedSection}>
            <TouchableOpacity style={styles.savedItem} onPress={() => handleSearch('Ikeja')}>
              <View style={styles.savedIconBox}><Text style={styles.savedIcon}>🏠</Text></View>
              <Text style={styles.savedLabel}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.savedItem} onPress={() => handleSearch('Lekki')}>
              <View style={styles.savedIconBox}><Text style={styles.savedIcon}>💼</Text></View>
              <Text style={styles.savedLabel}>Work</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>Popular Markets (Iya Oloja)</Text>
          {nigeriaService.getPopularMarkets().map(market => (
            <TouchableOpacity
              key={market.name}
              style={styles.popularItem}
              onPress={() => router.push({
                pathname: '/ride/select',
                params: {
                  destName: market.name,
                  destState: market.state,
                  destLat: market.lat,
                  destLng: market.lng,
                }
              })}
            >
              <Text style={styles.popularIcon}>🛒</Text>
              <Text style={styles.popularText}>{market.name}, {market.state}</Text>
            </TouchableOpacity>
          ))}

          <Text style={styles.sectionTitle}>Popular Cities</Text>
          <TouchableOpacity style={styles.popularItem} onPress={() => handleSearch('Lekki')}>
            <Text style={styles.popularIcon}>🏙️</Text>
            <Text style={styles.popularText}>Lekki Phase 1, Lagos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.popularItem} onPress={() => handleSearch('Ikeja')}>
            <Text style={styles.popularIcon}>🏢</Text>
            <Text style={styles.popularText}>Ikeja City Mall, Lagos</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.popularItem} onPress={() => handleSearch('Abuja')}>
            <Text style={styles.popularIcon}>🏛️</Text>
            <Text style={styles.popularText}>Central Area, Abuja</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 24, fontWeight: '700', color: '#0A0A0A' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#0A0A0A' },

  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: 12,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.brand.primary, marginRight: 12 },
  input: { flex: 1, height: 50, fontSize: 16, color: '#0A0A0A' },

  resultsList: { flex: 1 },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F8F8F8',
    gap: 16,
  },
  resultIconBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center' },
  resultIcon: { fontSize: 18 },
  resultTextWrapper: { flex: 1 },
  resultTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  locationType: { fontSize: 11, fontWeight: '700', color: '#555', textTransform: 'uppercase' },
  cityName: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  stateName: { fontSize: 13, color: '#666', marginTop: 2 },

  savedSection: { flexDirection: 'row', gap: 12, marginBottom: 30 },
  savedItem: { flex: 1, backgroundColor: '#F8F8F8', padding: 16, borderRadius: BorderRadius.xl, alignItems: 'center', gap: 8 },
  savedIconBox: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center' },
  savedIcon: { fontSize: 20 },
  savedLabel: { fontSize: 14, fontWeight: '700', color: '#0A0A0A' },

  popularSection: { flex: 1, padding: 20 },
  currentLocBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 30,
    backgroundColor: '#F0FFF4',
    padding: 16,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#C6F6D5',
  },
  currentLocIconBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.brand.primary, alignItems: 'center', justifyContent: 'center' },
  currentLocIcon: { fontSize: 18 },
  currentLocText: { fontSize: 16, fontWeight: '700', color: Colors.brand.primary },

  sectionTitle: { fontSize: 14, fontWeight: '700', color: '#888', marginBottom: 16, textTransform: 'uppercase' },
  popularItem: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 20 },
  popularIcon: { fontSize: 20 },
  popularText: { fontSize: 15, fontWeight: '600', color: '#0A0A0A' },
});
