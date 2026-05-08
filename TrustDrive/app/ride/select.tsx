import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { matchingService } from '@/services/matchingService';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Animated from 'react-native-reanimated';
import { useAnimatedStyle, withRepeat, withTiming, withSequence } from 'react-native-reanimated';

const PICKUP_COORDS = { latitude: 6.4589, longitude: 3.6015 }; // Victoria Island
const DEST_COORDS = { latitude: 6.4367, longitude: 3.5183 }; // Lekki Phase 1

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type VehicleOption = {
  id: string;
  name: string;
  type: 'bike' | 'car';
  capacity: number;
  eta: string;
  time: string;
  price: string;
  isFaster?: boolean;
  emoji: string;
};

export default function SelectRideScreen() {
  const [selectedId, setSelectedId] = useState('comfort');
  const [isMatching, setIsMatching] = useState(false);
  const pulse = Animated.useSharedValue(1);

  React.useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 2 - pulse.value,
  }));

  const OPTIONS: VehicleOption[] = [
    { 
      id: 'comfort', 
      name: 'TrustDrive Comfort', 
      type: 'car', 
      capacity: 4, 
      eta: '3 min away', 
      time: '11:45 PM', 
      price: '₦2,450.00', 
      isFaster: true,
      emoji: '🚗'
    },
    { 
      id: 'bike', 
      name: 'TrustBike', 
      type: 'bike', 
      capacity: 1, 
      eta: '2 min away', 
      time: '11:44 PM', 
      price: '₦1,200.00',
      emoji: '🏍️'
    },
    { 
      id: 'share', 
      name: 'TrustShare', 
      type: 'car', 
      capacity: 2, 
      eta: '5 min away', 
      time: '11:47 PM', 
      price: '₦1,800.00',
      emoji: '👥'
    },
    { 
      id: 'premium', 
      name: 'TrustXL', 
      type: 'car', 
      capacity: 6, 
      eta: '6 min away', 
      time: '11:48 PM', 
      price: '₦3,850.00',
      emoji: '🚙'
    },
  ];

  const handleConfirm = () => {
    setIsMatching(true);
    // Pulse for 2 seconds then navigate
    setTimeout(() => {
      router.push('/ride/matching');
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Live Map Integration */}
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={{
            ...PICKUP_COORDS,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          customMapStyle={mapStyle}
        >
          {/* Live Position Pulsing Dot */}
          <Marker coordinate={PICKUP_COORDS} flat anchor={{ x: 0.5, y: 0.5 }}>
            <View style={styles.liveMarkerWrapper}>
              <Animated.View style={[styles.livePulse, pulseStyle]} />
              <View style={styles.liveDot} />
            </View>
          </Marker>

          <Marker coordinate={PICKUP_COORDS} title="Pickup">
            <View style={styles.markerContainer}>
              <View style={styles.markerDot} />
            </View>
          </Marker>
          <Marker coordinate={DEST_COORDS} title="Destination">
             <View style={[styles.markerContainer, styles.markerDest]}>
                <View style={styles.markerSquare} />
             </View>
          </Marker>
          
          {/* Simulated Polyline */}
          <Polyline
            coordinates={[PICKUP_COORDS, DEST_COORDS]}
            strokeColor="#000"
            strokeWidth={3}
          />
        </MapView>

        {/* Address Bubbles Overlay */}
        <View style={styles.addressBubbles}>
           <View style={styles.bubble}>
              <Text style={styles.bubbleText}>Victoria Island, Lagos</Text>
           </View>
           <View style={[styles.bubble, styles.bubbleDest]}>
              <Text style={styles.bubbleText}>Lekki Phase 1</Text>
           </View>
        </View>
      </View>

      <View style={styles.sheet}>
        <Text style={styles.sheetTitle}>Choose a ride</Text>
        
        <ScrollView style={styles.optionsList} showsVerticalScrollIndicator={false}>
          {OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.optionItem,
                selectedId === opt.id && styles.optionItemActive
              ]}
              onPress={() => setSelectedId(opt.id)}
              activeOpacity={0.8}
            >
              <View style={styles.optionLeft}>
                <View style={styles.iconBox}>
                   <Text style={styles.iconEmoji}>{opt.emoji}</Text>
                   {opt.id === 'comfort' && <Text style={styles.sparkles}>✨</Text>}
                </View>
                <View style={styles.optionInfo}>
                  <View style={styles.nameRow}>
                    <Text style={styles.optionName}>{opt.name}</Text>
                    <Text style={styles.capacity}>👤{opt.capacity}</Text>
                  </View>
                  <Text style={styles.etaText}>{opt.time} · {opt.eta}</Text>
                  {opt.isFaster && (
                    <View style={styles.fasterBadge}>
                       <Text style={styles.fasterText}>⚡ Faster</Text>
                    </View>
                  )}
                </View>
              </View>
              <Text style={styles.priceText}>{opt.price}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Payment Method Selector */}
        <TouchableOpacity style={styles.paymentSelector}>
          <View style={styles.paymentLeft}>
            <View style={styles.paymentIcon}>
               <Text style={styles.paymentEmoji}>💳</Text>
            </View>
            <Text style={styles.paymentName}>TrustDrive Wallet</Text>
          </View>
          <Text style={styles.paymentChevron}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
          <Text style={styles.confirmBtnText}>Confirm {OPTIONS.find(o => o.id === selectedId)?.name}</Text>
        </TouchableOpacity>
      </View>

      {isMatching && (
        <View style={styles.radarOverlay}>
           <View style={styles.radarRing}>
             <Animated.View style={[styles.radarCircle, pulseStyle]} />
             <Animated.View style={[styles.radarCircle, pulseStyle, { animationDelay: '0.5s' } as any]} />
             <Text style={styles.radarEmoji}>{OPTIONS.find(o => o.id === selectedId)?.emoji}</Text>
           </View>
           <Text style={styles.radarText}>Connecting to Captain...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  mapContainer: {
    height: 280,
    position: 'relative',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  addressBubbles: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    gap: 8,
  },
  bubble: {
    backgroundColor: '#FFF',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bubbleDest: {
    marginLeft: 30,
  },
  bubbleText: { fontWeight: '700', color: '#0A0A0A', fontSize: 13 },

  markerContainer: {
    width: 14,
    height: 14,
    backgroundColor: '#FFF',
    borderWidth: 3,
    borderColor: '#000',
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markerDest: {
    borderRadius: 0,
    width: 12,
    height: 12,
  },
  markerDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#000' },
  markerSquare: { width: 4, height: 4, backgroundColor: '#000' },

  liveMarkerWrapper: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  livePulse: { position: 'absolute', width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(47, 128, 237, 0.3)' },
  liveDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#2F80ED', borderWidth: 2, borderColor: '#FFF' },

  sheet: {
    flex: 1,
    backgroundColor: '#FFF',
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 20,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 20,
    color: '#0A0A0A',
  },
  
  optionsList: { flex: 1 },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginBottom: 12,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  optionItemActive: {
    borderColor: '#0A0A0A',
    borderWidth: 2,
  },
  optionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconBox: {
    width: 60,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconEmoji: { fontSize: 32 },
  sparkles: { position: 'absolute', top: -10, right: 0, fontSize: 14 },
  
  optionInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  optionName: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  capacity: { fontSize: 12, fontWeight: '600', color: '#666' },
  etaText: { fontSize: 13, color: '#666', marginTop: 2 },
  
  fasterBadge: {
    backgroundColor: '#2F80ED',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  fasterText: { color: '#FFF', fontSize: 10, fontWeight: '800' },
  
  priceText: { fontSize: 16, fontWeight: '800', color: '#0A0A0A' },

  paymentSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#EEE',
    marginTop: 10,
  },
  paymentLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  paymentIcon: { width: 32, height: 20, backgroundColor: '#F0F0F0', borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  paymentEmoji: { fontSize: 12 },
  paymentName: { fontSize: 15, fontWeight: '600', color: '#0A0A0A' },
  paymentChevron: { fontSize: 20, color: '#CCC' },

  confirmBtn: {
    backgroundColor: '#0A0A0A',
    height: 56,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  confirmBtnText: { color: '#FFF', fontSize: 17, fontWeight: '700' },

  radarOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  radarRing: {
    width: 200,
    height: 200,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarCircle: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: Colors.brand.primary,
  },
  radarEmoji: { fontSize: 40 },
  radarText: { marginTop: 20, fontSize: 18, fontWeight: '700', color: '#0A0A0A' },
});

// Custom Minimal Map Style (Optional for better aesthetics)
const mapStyle = [
  { "featureType": "administrative", "elementType": "geometry", "stylers": [{ "visibility": "off" }] },
  { "featureType": "poi", "stylers": [{ "visibility": "off" }] },
  { "featureType": "road", "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
  { "featureType": "transit", "stylers": [{ "visibility": "off" }] }
];
