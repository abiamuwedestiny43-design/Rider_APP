'use client';

import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Slot } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import 'react-native-reanimated';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/useColorScheme';
import '@/services/backgroundTasks'; // Ensure tasks are defined

let Notifications: any = null;
function loadNotifications() {
  if (Notifications) return Notifications;
  if (typeof window === 'undefined') return null;
  try {
    Notifications = require('expo-notifications');
    return Notifications;
  } catch {
    return null;
  }
}

function useNotificationObserver() {
  useEffect(() => {
    const notifications = loadNotifications();
    if (!notifications) return;

    notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
      }),
    });

    let isMounted = true;

    function redirect(notification: any) {
      const url = notification.request.content.data?.url;
      if (typeof url === 'string') {
        router.push(url as any);
      }
    }

    notifications.getLastNotificationResponseAsync().then(response => {
      if (!isMounted || !response?.notification) return;
      redirect(response.notification);
    });

    const subscription = notifications.addNotificationResponseReceivedListener((response: any) => {
      redirect(response.notification);
    });

    return () => {
      isMounted = false;
      subscription.remove();
    };
  }, []);
}

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useNotificationObserver();
  const colorScheme = useColorScheme();

  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Slot />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
