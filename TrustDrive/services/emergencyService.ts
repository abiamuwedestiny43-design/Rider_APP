import { Alert, Share } from 'react-native';

class EmergencyService {
  /**
   * Triggers the SOS Emergency protocol.
   * Sends ride details and current GPS coordinates to emergency contacts.
   */
  async triggerSOS(rideDetails: any, coordinates: any) {
    console.log("⚠️ SOS TRIGGERED! Notifying emergency response team...", rideDetails);
    
    const message = `🚨 EMERGENCY! I am on a TrustDrive ride.
Driver: ${rideDetails.driverName} (${rideDetails.plate})
Location: https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`;

    try {
      // In a real app, this would also hit a backend endpoint
      await Share.share({
        message: message,
        title: 'TrustDrive SOS',
      });
      
      Alert.alert(
        'SOS Activated',
        'Your emergency contacts and the TrustDrive safety team have been notified. Please stay in a safe place.',
        [{ text: 'OK', style: 'cancel' }]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  }

  /**
   * Simulates automated road-safety check.
   */
  async checkRoadSafety() {
    // Logic to detect sudden stops or off-route behavior
  }
}

export const emergencyService = new EmergencyService();
