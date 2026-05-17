'use client';

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from '@/components/MapViewWrapper';
import { rideTracker, Telemetry } from '@/services/rideTracker';

function loadNotifications() {
  if (typeof window === 'undefined') return null;
  try {
    return require('expo-notifications');
  } catch {
    return null;
  }
}
import { mapStyleLight, mapStyleDark } from '@/constants/MapStyles';
import { Accelerometer } from 'expo-sensors';
import * as Battery from 'expo-battery';
import { startBackgroundRoadMonitoring, stopBackgroundRoadMonitoring } from '@/services/backgroundTasks';
import { emergencyService } from '@/services/emergencyService';
import { socketService } from '@/services/socketService';
import { useRideStore } from '@/store/rideStore';

type Stage = 'finding' | 'matched' | 'arriving' | 'ontrip';

const STAGES: { key: Stage; label: string; sub: string; emoji: string }[] = [
  { key: 'finding', label: 'Finding your driver...', sub: 'Matching you with a nearby TrustDrive partner', emoji: '🔍' },
  { key: 'matched', label: 'Driver matched!', sub: 'Emeka A. is on the way · ⭐ 4.9', emoji: '🤝' },
  { key: 'arriving', label: 'Driver arriving', sub: '2 min away · Toyota Corolla · LSD 432 KT', emoji: '🚗' },
  { key: 'ontrip', label: 'Passing Zuma Rock', sub: 'Enjoy your TrustDrive experience', emoji: '⛰️' },
];

const NIGERIAN_LANDMARKS = [
  { name: 'Zuma Rock', emoji: '⛰️', location: 'Abuja' },
  { name: 'National Arts Theatre', emoji: '🎭', location: 'Lagos' },
  { name: 'Lekki Conservation Centre', emoji: '🌿', location: 'Lagos' },
  { name: 'Aso Rock', emoji: '🏔️', location: 'Abuja' },
  { name: 'Third Mainland Bridge', emoji: '🌉', location: 'Lagos' },
];

export default function TrackingScreen() {
  const [stage, setStage] = useState<Stage>('arriving');
  const [stageIdx, setStageIdx] = useState(0);
  const [landmarkIdx, setLandmarkIdx] = useState(0);
  const [telemetry, setTelemetry] = useState<Telemetry | null>(null);
  const [isBumpy, setIsBumpy] = useState(false);
  const [showTripStart, setShowTripStart] = useState(false);
  const [adjustedFare, setAdjustedFare] = useState<number | null>(null);
  const mapRef = useRef<MapView>(null);

  const isNight = new Date().getHours() >= 19 || new Date().getHours() < 6;

  const updateStatus = useRideStore(state => state.updateStatus);
  const activeRide = useRideStore(state => state.activeRide);
  const pulse = new Animated.Value(1);

  useEffect(() => {
    // Simulate stage progression
    const timers = [
      setTimeout(() => setStageIdx(1), 3000),
      setTimeout(() => setStageIdx(2), 6000),
      setTimeout(() => setStageIdx(3), 10000),
    ];

    // Cycle landmarks during the trip
    const landmarkInterval = setInterval(() => {
      setLandmarkIdx(prev => (prev + 1) % NIGERIAN_LANDMARKS.length);
    }, 5000);

    const notifications = loadNotifications();
    if (notifications) {
      notifications.requestPermissionsAsync();
    }

    // Start Telemetry
    rideTracker.startTracking({ latitude: 0, longitude: 0, distanceToPickup: 0, etaMinutes: 0, speed: 0, heading: 0 }, async (data) => {
      setTelemetry(data);

      // Dynamic Fare Adjustment (Simulate if traffic delay is long)
      if (data.speed < 10 && !adjustedFare) {
        setAdjustedFare(1200 + 150); // Add traffic surcharge
      }

      // Speeding Alert
      if (data.speed > 80 && notifications) {
        notifications.scheduleNotificationAsync({
          content: {
            title: "Safety Alert: Speeding",
            body: "Your captain is exceeding the safe speed limit. We've alerted him to slow down.",
          },
          trigger: null,
        });
      }

      // Push notification if driver is near (< 200m)
      if (data.distanceToPickup < 200 && data.distanceToPickup > 0 && notifications) {
        notifications.scheduleNotificationAsync({
          content: {
            title: "Driver is near!",
            body: "Your captain Emeka A. is arriving at your pickup location.",
          },
          trigger: null,
        });
      }

      // Auto-follow camera
      mapRef.current?.animateToRegion({
        latitude: data.latitude,
        longitude: data.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);

      if (data.etaMinutes === 0) {
        setStage('ontrip');
        socketService.simulateIncomingEvent('driver_arrived', {});
      }
    });

    // Initialize Sockets
    socketService.connect();
    socketService.on('driver_arrived', () => {
      Alert.alert('Driver Arrived', 'Your captain Emeka A. has arrived at the pickup location.');
    });

    socketService.on('trip_started', () => {
      setStage('ontrip');
      updateStatus('ontrip');
      setShowTripStart(true);
      setTimeout(() => setShowTripStart(false), 3000);
    });

    socketService.on('trip_finished', () => {
      router.replace('/ride/complete');
    });

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(landmarkInterval);
      rideTracker.stopTracking();
      socketService.disconnect();
    };
  }, []);

  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);
  const [isLowBattery, setIsLowBattery] = useState(false);

  useEffect(() => {
    let subscription: any;
    if (stageIdx === 3) {
      startBackgroundRoadMonitoring();
      Accelerometer.setUpdateInterval(500);
      subscription = Accelerometer.addListener(data => {
        const force = Math.sqrt(data.x ** 2 + data.y ** 2 + data.z ** 2);
        if (force > 1.5) {
          setIsBumpy(true);
          setTimeout(() => setIsBumpy(false), 3000);
        }
      });
    } else {
      stopBackgroundRoadMonitoring();
    }
    return () => {
      subscription?.remove();
      stopBackgroundRoadMonitoring();
    };
  }, [stageIdx]);

  useEffect(() => {
    let batterySub: any;

    const checkBattery = async () => {
      const level = await Battery.getBatteryLevelAsync();
      const state = await Battery.getBatteryStateAsync();
      setBatteryLevel(level);

      if (level <= 0.15 && state !== Battery.BatteryState.CHARGING) {
        setIsLowBattery(true);
      } else {
        setIsLowBattery(false);
      }
    };

    checkBattery();

    batterySub = Battery.addBatteryLevelListener(({ batteryLevel }) => {
      setBatteryLevel(batteryLevel);
      if (batteryLevel <= 0.15) setIsLowBattery(true);
      else setIsLowBattery(false);
    });

    return () => batterySub?.remove();
  }, []);

  useEffect(() => {
    if (stageIdx === 0) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1.15, duration: 700, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 1, duration: 700, useNativeDriver: true }),
        ])
      ).start();
    }
  }, [stageIdx]);

  const currentStage = STAGES[stageIdx];

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        showsTraffic={true}
        customMapStyle={isNight ? mapStyleDark : mapStyleLight}
        initialRegion={{
          latitude: 6.4589,
          longitude: 3.6015,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
      >
        {telemetry && (
          <Marker
            coordinate={{ latitude: telemetry.latitude, longitude: telemetry.longitude }}
            rotation={telemetry.heading}
            anchor={{ x: 0.5, y: 0.5 }}
          >
            <View style={styles.driverMarker}>
              <Text style={styles.markerEmoji}>🚗</Text>
            </View>
          </Marker>
        )}
        <Marker coordinate={{ latitude: 6.4589, longitude: 3.6015 }} title="Pickup" />
      </MapView>

      <SafeAreaView style={styles.overlay} pointerEvents="box-none">
        <View style={styles.header}>
          <View style={[styles.statusBox, telemetry?.isRecalculating && styles.statusBoxWarning]}>
            <Text style={[styles.statusMain, telemetry?.isRecalculating && styles.statusMainWarning]}>
              {telemetry?.isRecalculating ? 'Recalculating Route...' : (telemetry?.etaMinutes === 0 ? 'Driver has arrived' : 'Your driver is on the way')}
            </Text>
            <Text style={styles.statusSub}>
              {telemetry?.speed && telemetry.speed < 10 ? '🚦 Heavy Traffic · ' : ''}
              {telemetry ? `Arriving in ${telemetry.etaMinutes} mins · ${(telemetry.distanceToPickup / 1000).toFixed(1)} km` : 'Calculating ETA...'}
            </Text>
          </View>
        </View>

        {telemetry && (
          <View style={styles.telemetryBadge}>
            <Text style={styles.telemetryText}>
              🛡️ ROUTE PROTECTED · SPEED: {Math.round(telemetry.speed)} km/h
            </Text>
          </View>
        )}

        {telemetry && telemetry.speed > 80 && (
          <View style={[styles.telemetryBadge, styles.speedingBadge]}>
            <Text style={styles.telemetryText}>
              ⚠️ SPEEDING DETECTED: {Math.round(telemetry.speed)} km/h
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={styles.sosBtn}
          onPress={() => emergencyService.triggerSOS({
            driverName: 'Emeka A.',
            plate: 'LSD 432 KT'
          }, { latitude: telemetry?.latitude || 6.4589, longitude: telemetry?.longitude || 3.6015 })}
        >
          <Text style={styles.sosText}>SOS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.chatBtn}
          onPress={() => router.push('/ride/chat')}
        >
          <Text style={styles.chatIcon}>💬</Text>
        </TouchableOpacity>

        {showTripStart && (
          <Animated.View
            entering={FadeIn.duration(500)}
            exiting={FadeOut.duration(500)}
            style={styles.tripStartOverlay}
          >
            <View style={styles.checkCircle}>
              <Text style={styles.checkIcon}>✓</Text>
            </View>
            <Text style={styles.tripStartTitle}>Trip Started!</Text>
            <Text style={styles.tripStartSub}>Headed to {activeRide?.destination}</Text>
          </Animated.View>
        )}

        {isBumpy && (
          <View style={styles.bumpBadge}>
            <Text style={styles.bumpBadgeText}>📳 Bumpy Road Detected</Text>
          </View>
        )}

        {isLowBattery && (
          <View style={[styles.bumpBadge, { backgroundColor: Colors.brand.error, top: 90 }]}>
            <Text style={styles.bumpBadgeText}>🪫 Low Battery Warning!</Text>
          </View>
        )}
      </SafeAreaView>

      <View style={styles.sheet}>
        <View style={styles.driverCard}>
          <View style={styles.driverAvatar}>
            <Text style={styles.driverAvatarText}>EA</Text>
          </View>
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>
              {stageIdx >= 1 ? 'Emeka Adeyemi' : 'Searching...'}
            </Text>
            <Text style={styles.driverSub}>
              {stageIdx >= 1 ? '⭐ 4.92 · Toyota Corolla · LSD 432 KT' : 'Finding the best driver near you'}
            </Text>
          </View>
          {stageIdx >= 1 && (
            <TouchableOpacity style={styles.callBtn}>
              <Text style={styles.callBtnText}>📞</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.progressRow}>
          {STAGES.map((s, i) => (
            <React.Fragment key={s.key}>
              <View style={[styles.progressDot, i <= stageIdx && styles.progressDotActive]} />
              {i < STAGES.length - 1 && (
                <View style={[styles.progressLine, i < stageIdx && styles.progressLineActive]} />
              )}
            </React.Fragment>
          ))}
        </View>
        <Text style={styles.progressLabel}>{currentStage.sub}</Text>

        <View style={styles.fareRow}>
          <Text style={styles.fareLabel}>Estimated Fare</Text>
          <View>
            <Text style={[styles.fareAmount, adjustedFare && styles.fareStrikethrough]}>₦1,200</Text>
            {adjustedFare && <Text style={styles.fareAdjusted}>₦{adjustedFare} (Traffic Adj.)</Text>}
          </View>
        </View>

        {stageIdx < 2 && (
          <TouchableOpacity onPress={() => router.back()} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancel Ride</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  map: { ...StyleSheet.absoluteFillObject },
  overlay: { ...StyleSheet.absoluteFillObject },

  header: { padding: 16 },
  statusBox: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: BorderRadius.xl,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  statusMain: { fontSize: 18, fontWeight: '800', color: '#0A0A0A' },
  statusMainWarning: { color: '#FF9800' },
  statusBoxWarning: { borderColor: '#FF9800', borderWidth: 2 },
  statusSub: { fontSize: 14, color: '#666', marginTop: 4 },

  driverMarker: {
    width: 40,
    height: 40,
    backgroundColor: '#FFF',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#0A0A0A',
  },
  markerEmoji: { fontSize: 24 },

  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },

  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  driverAvatarText: { fontSize: 16, fontWeight: '800', color: '#fff' },
  driverInfo: { flex: 1 },
  driverName: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  driverSub: { fontSize: 12, color: '#888', marginTop: 3 },
  callBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F0FFF4',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.brand.primary,
  },
  callBtnText: { fontSize: 20 },

  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#DDD',
  },
  progressDotActive: { backgroundColor: Colors.brand.primary },
  progressLine: { flex: 1, height: 2, backgroundColor: '#EEE' },
  progressLineActive: { backgroundColor: Colors.brand.primary },
  progressLabel: { fontSize: 13, color: '#555', marginBottom: 20, lineHeight: 18 },

  fareRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20 },
  fareLabel: { fontSize: 14, color: '#555', fontWeight: '500' },
  fareAmount: { fontSize: 18, fontWeight: '800', color: '#0A0A0A' },
  fareStrikethrough: { textDecorationLine: 'line-through', fontSize: 14, color: '#888' },
  fareAdjusted: { fontSize: 18, fontWeight: '900', color: Colors.brand.error },

  cancelBtn: { alignItems: 'center', padding: 10 },
  cancelText: { fontSize: 14, color: '#888', textDecorationLine: 'underline' },

  bumpBadge: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: 'rgba(255, 152, 0, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bumpBadgeText: { color: '#FFF', fontSize: 13, fontWeight: '800' },

  telemetryBadge: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.lg,
  },
  telemetryText: { color: '#FFF', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  speedingBadge: { backgroundColor: Colors.brand.error },

  sosBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
  },
  sosText: { color: '#FFF', fontSize: 13, fontWeight: '900' },

  chatBtn: {
    position: 'absolute',
    top: 84,
    right: 20,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  chatIcon: { fontSize: 22 },

  tripStartOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 100, 0, 0.9)', // Brand Primary with opacity
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2000,
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  checkIcon: { fontSize: 40, color: '#006400', fontWeight: '900' },
  tripStartTitle: { color: '#FFF', fontSize: 28, fontWeight: '900', letterSpacing: 1 },
  tripStartSub: { color: 'rgba(255,255,255,0.8)', fontSize: 16, marginTop: 8, fontWeight: '600' },
});
