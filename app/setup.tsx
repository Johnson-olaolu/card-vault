import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, Text, TextInput, TouchableOpacity } from 'react-native';
import { CommonStyles, Theme } from '../constants/Styles';
import { Storage } from '../utils/storage';

export default function SetupScreen() {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [step, setStep] = useState(1);
  const router = useRouter();

  const handleNext = () => {
    if (pin.length !== 6) {
      Alert.alert('Invalid PIN', 'PIN must be 6 digits.');
      return;
    }
    setStep(2);
  };

  const handleConfirm = async () => {
    if (confirmPin !== pin) {
      Alert.alert('Error', 'PINs do not match. Please try again.');
      setStep(1);
      setPin('');
      setConfirmPin('');
      return;
    }
    await Storage.savePin(pin);
    // Force reload or let layout handle redirect. 
    // Since layout state is local, we might need a context or just reload app.
    // For simplicity in this refactor, we can pass params or use a global store.
    // However, since layout handles redirects based on its own state which is initialized on mount,
    // we might need to trigger a state update there.
    // A simple way is to use `router.replace('/login')` but that would ask for PIN again.
    // Ideally we use a Context. For now, let's just redirect to login so they can "login" with the new PIN.
    router.replace('/login');
  };

  return (
    <SafeAreaView style={CommonStyles.centeredContainer}>
      <Text style={Theme.typography.header}>
        {step === 1 ? 'Set a 6-digit PIN' : 'Confirm your PIN'}
      </Text>
      <Text style={[Theme.typography.subHeader, { marginBottom: 20 }]}>
        {step === 1 ? 'Protect your card vault' : 'Re-enter to confirm'}
      </Text>

      <TextInput
        style={[CommonStyles.input, { width: '80%', textAlign: 'center', letterSpacing: 10, fontSize: 24 }]}
        value={step === 1 ? pin : confirmPin}
        onChangeText={step === 1 ? setPin : setConfirmPin}
        keyboardType="numeric"
        maxLength={6}
        secureTextEntry
        autoFocus
      />

      <TouchableOpacity 
        style={[CommonStyles.button, { width: '80%' }]} 
        onPress={step === 1 ? handleNext : handleConfirm}
      >
        <Text style={CommonStyles.buttonText}>
          {step === 1 ? 'Next' : 'Confirm'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
