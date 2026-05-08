import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker, PROVIDER_GOOGLE, Polyline } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CaptainDashboard() {
  const [isOnline, setIsOnline] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [showArrival, setShowArrival] = useState(false);
  const [navPrompt, setNavPrompt] = useState('Continue straight');
  const [incomingRequest, setIncomingRequest] = useState<any>({
    rider: 'Emeka Obi',
    pickup: '15 Admiralty Way, Lekki',
    destination: '22 Herbert Macaulay Way, Yaba',
    distance: '3.2 km',
    fare: '₦2,450',
  });

  const ROUTE_COORDS = [
    { latitude: 6.4589, longitude: 3.6015 },
    { latitude: 6.4550, longitude: 3.5900 },
    { latitude: 6.4510, longitude: 3.5800 },
    { latitude: 6.4480, longitude: 3.5700 },
    { latitude: 6.4450, longitude: 3.5500 },
    { latitude: 6.4420, longitude: 3.5400 },
    { latitude: 6.4390, longitude: 3.5300 },
    { latitude: 6.4367, longitude: 3.5183 }
  ];

  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    let interval: any;
    if (isOnline && currentStep < ROUTE_COORDS.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, 3000);
    } else if (currentStep === ROUTE_COORDS.length - 1) {
      setShowArrival(true);
    }
    return () => clearInterval(interval);
  }, [isOnline, currentStep]);

  useEffect(() => {
    // Simulated Voice Prompts
    if (currentStep === 2) setNavPrompt('Turn Left in 200m onto Herbert Macaulay');
    if (currentStep === 5) setNavPrompt('Continue straight for 1km');
    if (currentStep === 7) setNavPrompt('Destination is on your right');
  }, [currentStep]);

  useEffect(() => {
    if (mapRef.current && currentStep < ROUTE_COORDS.length) {
      mapRef.current.animateToRegion({
        ...ROUTE_COORDS[currentStep],
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }, 1000);
    }
  }, [currentStep]);

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Search Header */}
      <SafeAreaView style={styles.headerOverlay}>
        <View style={styles.searchHeader}>
           <TouchableOpacity style={styles.menuBtn}>
              <Text style={styles.menuIcon}>☰</Text>
           </TouchableOpacity>
           <View style={styles.searchTitleBox}>
              <Text style={styles.searchPin}>📍</Text>
              <Text style={styles.searchTitle}>Victoria Island, Lagos</Text>
           </View>
           <TouchableOpacity style={styles.searchBtn}>
              <Text style={styles.searchIcon}>🔍</Text>
           </TouchableOpacity>
        </View>
      </SafeAreaView>

      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 6.4589,
          longitude: 3.6015,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
        customMapStyle={mapStyleMinimal}
      >
        {/* Route Visualization */}
        <Polyline
          coordinates={ROUTE_COORDS}
          strokeColor="#2F80ED"
          strokeWidth={4}
          lineDashPattern={[1]}
        />

        {/* Pickup Marker / Moving Captain */}
        <Marker coordinate={ROUTE_COORDS[currentStep]} anchor={{ x: 0.5, y: 0.5 }}>
           <View style={styles.pickupMarkerOuter}>
              <View style={styles.pickupMarkerInner} />
           </View>
        </Marker>

        {/* Destination Pinpoint */}
        <Marker coordinate={{ latitude: 6.4367, longitude: 3.5183 }}>
           <View style={styles.destMarker}>
              <View style={styles.destCircle}>
                 <View style={styles.destDot} />
              </View>
              <View style={styles.destPin} />
           </View>
        </Marker>
      </MapView>

      {/* Navigation Prompt */}
      {isOnline && !showArrival && (
        <View style={styles.navPrompt}>
           <View style={styles.navIconBox}>
              <Text style={styles.navIcon}>⬅️</Text>
           </View>
           <View>
              <Text style={styles.navTitle}>{navPrompt}</Text>
              <Text style={styles.navSub}>ETA: {((ROUTE_COORDS.length - 1 - currentStep) * 2)} mins</Text>
           </View>
        </View>
      )}

      {/* Floating Side Buttons */}
      <View style={styles.sideButtons}>
         <TouchableOpacity style={styles.sideBtn} onPress={() => router.push('/earnings')}>
            <Text style={styles.sideIcon}>💰</Text>
         </TouchableOpacity>
         <TouchableOpacity style={styles.sideBtn}>
            <Text style={styles.sideIcon}>🎙️</Text>
         </TouchableOpacity>

      <View style={styles.bottomSheet}>
         {/* Profile Row */}
         <View style={styles.profileRow}>
            <View style={styles.avatarBox}>
               <View style={styles.avatarPlaceholder}>
                  <Text style={styles.avatarEmoji}>👤</Text>
               </View>
               <View style={styles.onlineStatus} />
            </View>
            <View style={styles.nameBox}>
               <Text style={styles.captainName}>Emeka Obi</Text>
               <Text style={styles.statusText}>Online</Text>
            </View>
            <View style={styles.contactActions}>
               <TouchableOpacity style={styles.iconCircle} onPress={() => router.push('/chat')}>
                  <Text style={styles.circleIcon}>💬</Text>
               </TouchableOpacity>
               <TouchableOpacity style={styles.iconCircle}>
                  <Text style={styles.circleIcon}>📞</Text>
               </TouchableOpacity>
            </View>
         </View>

         {/* Route Details */}
         <View style={styles.routeDetails}>
            <View style={styles.routeItem}>
               <View style={[styles.routeIndicator, { backgroundColor: '#2F80ED' }]} />
               <Text style={styles.routeLabel}>Starting coordinates</Text>
            </View>
            <View style={styles.routeDottedLine} />
            <View style={styles.routeItem}>
               <View style={[styles.routeIndicator, { backgroundColor: '#EB5757' }]} />
               <Text style={styles.routeLabel}>Coordinates of the destination</Text>
            </View>
         </View>

         {/* Final Actions */}
         <View style={styles.actionRow}>
            <TouchableOpacity style={styles.ignoreBtn} onPress={() => setIncomingRequest(null)}>
               <Text style={styles.actionBtnText}>IGNORE</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.acceptBtn} onPress={() => {}}>
               <Text style={styles.actionBtnText}>ACCEPT</Text>
            </TouchableOpacity>
         </View>
      </View>

      {/* Arrival Modal */}
      {showArrival && (
        <View style={styles.arrivalOverlay}>
           <View style={styles.arrivalCard}>
              <Text style={styles.arrivalEmoji}>🏁</Text>
              <Text style={styles.arrivalTitle}>You've Arrived!</Text>
              <Text style={styles.arrivalSub}>Please verify the rider's destination and complete the trip.</Text>
              <TouchableOpacity 
                style={styles.completeBtn}
                onPress={() => {
                  setShowArrival(false);
                  setCurrentStep(0);
                  router.push('/earnings');
                }}
              >
                 <Text style={styles.completeText}>Complete Ride</Text>
              </TouchableOpacity>
           </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  map: { ...StyleSheet.absoluteFillObject },
  
  headerOverlay: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 },
  searchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    margin: 20,
    paddingHorizontal: 15,
    height: 54,
    borderRadius: 27,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  menuBtn: { padding: 5 },
  menuIcon: { fontSize: 20, color: '#555' },
  searchTitleBox: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  searchPin: { fontSize: 14 },
  searchTitle: { fontSize: 15, fontWeight: '700', color: '#333' },
  searchBtn: { padding: 5 },
  searchIcon: { fontSize: 18, color: '#555' },

  sideButtons: { position: 'absolute', right: 20, top: 120, gap: 15 },
  sideBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 5, elevation: 3 },
  sideIcon: { fontSize: 20 },

  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 25,
    paddingBottom: 40,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 20,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 25 },
  avatarBox: { width: 54, height: 54, position: 'relative' },
  avatarPlaceholder: { width: 54, height: 54, borderRadius: 27, backgroundColor: '#F2F2F2', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#EEE' },
  avatarEmoji: { fontSize: 28 },
  onlineStatus: { position: 'absolute', top: 0, right: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: '#27AE60', borderWidth: 2, borderColor: '#FFF' },
  nameBox: { flex: 1, marginLeft: 15 },
  captainName: { fontSize: 18, fontWeight: '800', color: '#333' },
  statusText: { fontSize: 13, color: '#27AE60', fontWeight: '600' },
  contactActions: { flexDirection: 'row', gap: 12 },
  iconCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#F8F9FA', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#EEE' },
  circleIcon: { fontSize: 18 },

  routeDetails: { marginBottom: 30, paddingHorizontal: 10 },
  routeItem: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  routeIndicator: { width: 10, height: 10, borderRadius: 5 },
  routeLabel: { fontSize: 15, fontWeight: '500', color: '#888' },
  routeDottedLine: { width: 2, height: 20, borderLeftWidth: 2, borderColor: '#EEE', borderStyle: 'dotted', marginLeft: 4, marginVertical: 4 },

  actionRow: { flexDirection: 'row', gap: 15 },
  ignoreBtn: { flex: 1, height: 60, borderRadius: 15, backgroundColor: '#EB5757', alignItems: 'center', justifyContent: 'center' },
  acceptBtn: { flex: 1, height: 60, borderRadius: 15, backgroundColor: '#27AE60', alignItems: 'center', justifyContent: 'center' },
  actionBtnText: { color: '#FFF', fontSize: 16, fontWeight: '800', letterSpacing: 1 },

  pickupMarkerOuter: { width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(47, 128, 237, 0.2)', alignItems: 'center', justifyContent: 'center' },
  pickupMarkerInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#2F80ED', borderWidth: 2, borderColor: '#FFF' },
  
  navPrompt: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    backgroundColor: '#000',
    padding: 20,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    zIndex: 10,
  },
  navIconBox: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#333', alignItems: 'center', justifyContent: 'center' },
  navIcon: { fontSize: 24 },
  navTitle: { color: '#FFF', fontSize: 16, fontWeight: '800' },
  navSub: { color: '#AAA', fontSize: 13, marginTop: 4 },

  arrivalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
  },
  arrivalCard: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
  },
  arrivalEmoji: { fontSize: 60, marginBottom: 20 },
  arrivalTitle: { fontSize: 24, fontWeight: '900', color: '#000', marginBottom: 10 },
  arrivalSub: { fontSize: 15, color: '#666', textAlign: 'center', lineHeight: 22, marginBottom: 30 },
  completeBtn: { width: '100%', height: 60, backgroundColor: '#27AE60', borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  completeText: { color: '#FFF', fontSize: 18, fontWeight: '900' },

  destMarker: { alignItems: 'center' },
  destCircle: { width: 34, height: 34, borderRadius: 17, backgroundColor: '#EB5757', padding: 4, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 5 },
  destDot: { flex: 1, backgroundColor: '#FFF', borderRadius: 13, borderWidth: 3, borderColor: '#EB5757' },
  destPin: { width: 4, height: 10, backgroundColor: '#EB5757', marginTop: -2 },
});

const mapStyleMinimal = [
  { "elementType": "geometry", "stylers": [{ "color": "#f5f5f5" }] },
  { "elementType": "labels.icon", "stylers": [{ "visibility": "off" }] },
  { "featureType": "road", "elementType": "geometry", "stylers": [{ "color": "#ffffff" }] },
  { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#e9e9e9" }] }
];
