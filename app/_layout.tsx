import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { Theme } from '../constants/Styles';
import { Storage } from '../utils/storage';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasPin, setHasPin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    checkPin();
  }, []);

  const checkPin = async () => {
    const pinExists = await Storage.hasPin();
    setHasPin(pinExists);
    setIsLoading(false);
  };

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === 'setup' || segments[0] === 'login';

    if (!hasPin && segments[0] !== 'setup') {
      // No PIN set, redirect to setup
      router.replace('/setup');
    } else if (hasPin && !isLoggedIn && segments[0] !== 'login') {
      // PIN set but not logged in, redirect to login
      router.replace('/login');
    } else if (isLoggedIn && inAuthGroup) {
      // Logged in but on auth screens, redirect to home
      router.replace('/');
    }
  }, [isLoading, hasPin, isLoggedIn, segments]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: Theme.colors.background, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={Theme.colors.background} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Theme.colors.surface },
          headerTintColor: Theme.colors.text,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: Theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="setup" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="add" options={{ title: 'Add Card' }} />
        <Stack.Screen name="profile" options={{ title: 'Settings' }} />
      </Stack>
    </>
  );
}
