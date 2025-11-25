import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CommonStyles, Theme } from '../constants/Styles';
import { Storage } from '../utils/storage';

export default function ProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const pin = params.pin as string;
  
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');

  const handleChangePin = async () => {
    if (oldPin.length !== 6 || newPin.length !== 6 || confirmNewPin.length !== 6) {
      Alert.alert('Error', 'All PINs must be 6 digits.');
      return;
    }

    if (newPin !== confirmNewPin) {
      Alert.alert('Error', 'New PINs do not match.');
      return;
    }

    // Verify old PIN
    const isOldPinCorrect = await Storage.verifyPin(oldPin);
    if (!isOldPinCorrect) {
      Alert.alert('Error', 'Incorrect old PIN.');
      return;
    }

    // Re-encrypt data
    try {
      const cards = await Storage.getCards(pin); // Decrypt with old PIN
      
      // Save new PIN
      await Storage.savePin(newPin);
      
      // Save cards with new PIN
      const success = await Storage.saveCards(cards, newPin);
      
      if (success) {
        Alert.alert('Success', 'PIN changed successfully. Please login again.');
        router.replace('/login');
      } else {
        Alert.alert('Error', 'Failed to re-encrypt data. PIN not changed.');
        // Revert PIN if save failed
        await Storage.savePin(pin);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'An error occurred while changing PIN.');
    }
  };

  return (
    <SafeAreaView style={CommonStyles.container}>
      <Text style={[Theme.typography.header, { marginBottom: 20 }]}>Security Settings</Text>
      
      <View style={CommonStyles.card}>
        <Text style={[Theme.typography.subHeader, { marginBottom: 16 }]}>Change PIN</Text>
        
        <Text style={Theme.typography.label}>Old PIN</Text>
        <TextInput 
          style={CommonStyles.input} 
          value={oldPin} 
          onChangeText={setOldPin} 
          keyboardType="numeric" 
          maxLength={6} 
          secureTextEntry 
        />

        <Text style={Theme.typography.label}>New PIN</Text>
        <TextInput 
          style={CommonStyles.input} 
          value={newPin} 
          onChangeText={setNewPin} 
          keyboardType="numeric" 
          maxLength={6} 
          secureTextEntry 
        />

        <Text style={Theme.typography.label}>Confirm New PIN</Text>
        <TextInput 
          style={CommonStyles.input} 
          value={confirmNewPin} 
          onChangeText={setConfirmNewPin} 
          keyboardType="numeric" 
          maxLength={6} 
          secureTextEntry 
        />

        <TouchableOpacity style={CommonStyles.button} onPress={handleChangePin}>
          <Text style={CommonStyles.buttonText}>Update PIN</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={CommonStyles.secondaryButton} onPress={() => router.back()}>
        <Text style={CommonStyles.secondaryButtonText}>Back</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
