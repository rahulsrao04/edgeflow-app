import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { Platform } from 'react-native';

export default function RootLayout() {
  useEffect(() => {
    // RevenueCat doesn't work in Expo Go
    // It will work in production build
    // Skip initialization in development
    if (!__DEV__) {
      const { initPurchases } = require('../lib/purchases');
      initPurchases();
    }
  }, []);

  return <Stack screenOptions={{ headerShown: false }} />;
}