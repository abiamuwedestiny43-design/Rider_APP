'use client';

import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { matchingService, Driver, RideRequest } from '@/services/matchingService';
import { locationService, RouteInfo } from '@/services/locationService';
import { useRideStore } from '@/store/rideStore';
import { Colors, BorderRadius } from '@/constants/Colors';

export default function MatchingScreen() {
  const [status, setStatus] = useState('Initiating 3km Search...');
  const [driver, setDriver] = useState<Driver | null>(null);
  const [fare, setFare] = useState<number | null>(null);
  const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);
  const setActiveRide = useRideStore(state => state.setActiveRide);
  
  const pulse = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.2, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    ).start();

    // Rotate animation for the "radar"
    Animated.loop(
      Animated.timing(rotate, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: true,
      })
    ).start();

    // Trigger matching engine
    const request: RideRequest = {
      pickup: 'Victoria Island',
      destination: 'Lekki Phase 1',
      fare: 0, 
      vehicle_type: 'bike', // Example from user request
      timestamp: new Date().toISOString(),
    };

    matchingService.findDriver(request).then(async (matchedDriver) => {
      if (matchedDriver) {
        setDriver(matchedDriver);
        setStatus('Driver Matched!');
        
        // Use Directions API for route info
        const info = await locationService.getDirections(request.pickup, request.destination);
        setRouteInfo(info);

        // Calculate dynamic fare based on actual route distance and vehicle type
        const distanceKm = parseFloat(info.distance);
        setFare(matchingService.calculateFare(distanceKm, request.vehicle_type));

        // Generate OTP and save to global store
        const generatedOtp = Math.floor(1000 + Math.random() * 9000).toString();
        setActiveRide({
          driverName: matchedDriver.name,
          vehicle: matchedDriver.vehicle,
          plate: matchedDriver.plate,
          otp: generatedOtp,
          status: 'matched',
          pickup: request.pickup,
          destination: request.destination,
        });

        // Transition to tracking after 3 seconds
        setTimeout(() => {
          router.replace('/ride/tracking');
        }, 3000);
      }
    });

    return () => matchingService.cancelRequest();
  }, []);

  const spin = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.radarContainer}>
          <Animated.View style={[styles.radar, { transform: [{ rotate: spin }] }]}>
            <LinearGradient
              colors={['rgba(0, 100, 0, 0.4)', 'transparent']}
              style={styles.radarSweep}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            />
          </Animated.View>
          
          <Animated.View style={[styles.centerPulse, { transform: [{ scale: pulse }] }]}>
            <Text style={styles.emoji}>{driver ? '🚗' : '🔍'}</Text>
          </Animated.View>
        </View>

        <Text style={styles.statusText}>{status}</Text>
        <Text style={styles.subText}>
          {driver ? `${driver.name} is arriving in 4 mins` : 'Scanning 3km radius for trusted captains nearby'}
        </Text>

        {driver && fare && routeInfo && (
          <View style={styles.driverCard}>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>{driver.name}</Text>
              <Text style={styles.vehicleInfo}>{driver.vehicle} · {driver.plate}</Text>
              <Text style={styles.routeTag}>Route: {routeInfo.distance} · {routeInfo.duration}</Text>
              <Text style={styles.fareTag}>Est. Fare: ₦{fare.toLocaleString()}</Text>
            </View>
            <View style={styles.driverRight}>
              <Text style={styles.rating}>⭐ {driver.rating}</Text>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { padding: 16, alignItems: 'flex-end' },
  cancelBtn: { padding: 8 },
  cancelText: { color: Colors.brand.error, fontWeight: '700', fontSize: 16 },
  
  content: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 },
  
  radarContainer: {
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  radar: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarSweep: {
    width: 140,
    height: 140,
    position: 'absolute',
    top: 0,
    left: 140,
    borderTopRightRadius: 140,
  },
  centerPulse: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 10,
  },
  emoji: { fontSize: 32 },
  
  statusText: { fontSize: 22, fontWeight: '800', color: '#0A0A0A', textAlign: 'center' },
  subText: { fontSize: 14, color: '#666', textAlign: 'center', marginTop: 8, lineHeight: 20 },
  
  driverCard: {
    marginTop: 40,
    width: '100%',
    backgroundColor: '#FAFAFA',
    padding: 20,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  driverInfo: { flex: 1 },
  driverName: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  vehicleInfo: { fontSize: 12, color: '#666', marginTop: 2 },
  routeTag: { fontSize: 12, color: '#444', marginTop: 4, fontWeight: '600' },
  fareTag: { fontSize: 13, fontWeight: '800', color: Colors.brand.primary, marginTop: 4 },
  driverRight: { alignItems: 'flex-end' },
  rating: { fontSize: 14, fontWeight: '700', color: '#0A0A0A' },
});
