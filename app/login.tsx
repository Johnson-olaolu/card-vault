import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, SafeAreaView, Text, TextInput, TouchableOpacity } from 'react-native';
import { CommonStyles, Theme } from '../constants/Styles';
import { Storage } from '../utils/storage';

export default function LoginScreen() {
  const [pin, setPin] = useState('');
  const router = useRouter();

  const handleLogin = async () => {
    if (pin.length !== 6) return;

    const isValid = await Storage.verifyPin(pin);
    if (isValid) {
      // Pass PIN to next screen via params or store. 
      // Expo Router params are string-only usually.
      // We will pass it as a query param for now, but strictly this is insecure for a real app.
      // A better approach is a global Context/Store (Zustand/Recoil).
      // For this refactor, we will stick to params but acknowledge the limitation.
      router.replace({ pathname: '/', params: { pin } });
    } else {
      Alert.alert('Error', 'Incorrect PIN');
      setPin('');
    }
  };

  useEffect(() => {
    if (pin.length === 6) {
      handleLogin();
    }
  }, [pin]);

  return (
    <SafeAreaView style={CommonStyles.centeredContainer}>
      <Text style={Theme.typography.header}>Welcome Back</Text>
      <Text style={[Theme.typography.subHeader, { marginBottom: 20 }]}>Enter your PIN to access Vault</Text>

      <TextInput
        style={[CommonStyles.input, { width: '80%', textAlign: 'center', letterSpacing: 10, fontSize: 24 }]}
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        maxLength={6}
        secureTextEntry
        autoFocus
      />

      <TouchableOpacity style={[CommonStyles.button, { width: '80%' }]} onPress={handleLogin}>
        <Text style={CommonStyles.buttonText}>Unlock</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
