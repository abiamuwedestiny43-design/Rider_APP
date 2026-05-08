import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import { Accelerometer } from 'expo-sensors';

export const ROAD_MONITORING_TASK = 'ROAD_MONITORING_TASK';

// Define the background task in global scope
TaskManager.defineTask(ROAD_MONITORING_TASK, ({ data, error }: any) => {
  if (error) {
    console.error('Background task error:', error);
    return;
  }

  if (data) {
    const { locations } = data;
    const location = locations[0];

    // In a real background scenario, sensors are restricted.
    // However, during a location event, we can record the coordinate.
    // If a bump was detected just before or during this window, we flag it.
    
    console.log(`[Background] Monitoring road at ${location.coords.latitude}, ${location.coords.longitude}`);
    
    // Logic to store background bumps could go here (e.g., in a database or local store)
  }
});

export const startBackgroundRoadMonitoring = async () => {
  const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
  if (foregroundStatus !== 'granted') return false;

  const { status: backgroundStatus } = await Location.requestBackgroundPermissionsAsync();
  if (backgroundStatus !== 'granted') return false;

  const isRegistered = await TaskManager.isTaskRegisteredAsync(ROAD_MONITORING_TASK);
  if (!isRegistered) {
    await Location.startLocationUpdatesAsync(ROAD_MONITORING_TASK, {
      accuracy: Location.Accuracy.Balanced,
      timeInterval: 10000, // Every 10 seconds
      distanceInterval: 10, // Or every 10 meters
      foregroundService: {
        notificationTitle: 'TrustDrive Road Monitor',
        notificationBody: 'Monitoring road quality for your safety.',
        notificationColor: '#00C853',
      },
    });
  }
  return true;
};

export const stopBackgroundRoadMonitoring = async () => {
  const isRegistered = await TaskManager.isTaskRegisteredAsync(ROAD_MONITORING_TASK);
  if (isRegistered) {
    await Location.stopLocationUpdatesAsync(ROAD_MONITORING_TASK);
  }
};
