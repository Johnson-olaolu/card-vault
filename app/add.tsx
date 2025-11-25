import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { CommonStyles, Theme } from '../constants/Styles';
import { Card, Storage } from '../utils/storage';

export default function AddCardScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const pin = params.pin as string;
  
  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [number, setNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [notes, setNotes] = useState('');

  const handleSave = async () => {
    // Basic Validation
    if (!name || !type || !number || !expiry || !cvv) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    if (number.length !== 16) {
      Alert.alert('Invalid Number', 'Card number must be 16 digits.');
      return;
    }

    if (!expiry.match(/^\d{2}\/\d{2}$/)) {
      Alert.alert('Invalid Expiry', 'Expiry must be in MM/YY format.');
      return;
    }

    const newCard: Card = {
      id: Date.now().toString(),
      name,
      type,
      number,
      expiry,
      cvv,
      notes,
    };

    try {
      const currentCards = await Storage.getCards(pin);
      const updatedCards = [...currentCards, newCard];
      const success = await Storage.saveCards(updatedCards, pin);

      if (success) {
        router.back();
      } else {
        Alert.alert('Error', 'Failed to save card.');
      }
    } catch (error) {
      Alert.alert('Error', 'An error occurred while saving.');
      console.error(error);
    }
  };

  return (
    <SafeAreaView style={CommonStyles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <Text style={[Theme.typography.header, { marginBottom: 20 }]}>Add New Card</Text>

        <Text style={Theme.typography.label}>Card Name (e.g. Personal Visa)</Text>
        <TextInput style={CommonStyles.input} value={name} onChangeText={setName} placeholder="Card Name" placeholderTextColor="#666" />

        <Text style={Theme.typography.label}>Card Type (e.g. Visa, Mastercard)</Text>
        <TextInput style={CommonStyles.input} value={type} onChangeText={setType} placeholder="Card Type" placeholderTextColor="#666" />

        <Text style={Theme.typography.label}>Card Number (16 digits)</Text>
        <TextInput 
          style={CommonStyles.input} 
          value={number} 
          onChangeText={setNumber} 
          keyboardType="numeric" 
          maxLength={16} 
          placeholder="0000 0000 0000 0000" 
          placeholderTextColor="#666"
        />

        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '48%' }}>
            <Text style={Theme.typography.label}>Expiry (MM/YY)</Text>
            <TextInput 
              style={CommonStyles.input} 
              value={expiry} 
              onChangeText={setExpiry} 
              placeholder="MM/YY" 
              placeholderTextColor="#666"
              maxLength={5}
            />
          </View>
          <View style={{ width: '48%' }}>
            <Text style={Theme.typography.label}>CVV</Text>
            <TextInput 
              style={CommonStyles.input} 
              value={cvv} 
              onChangeText={setCvv} 
              keyboardType="numeric" 
              maxLength={4} 
              placeholder="123" 
              placeholderTextColor="#666"
              secureTextEntry
            />
          </View>
        </View>

        <Text style={Theme.typography.label}>Notes (Optional)</Text>
        <TextInput 
          style={[CommonStyles.input, { height: 100, textAlignVertical: 'top' }]} 
          value={notes} 
          onChangeText={setNotes} 
          multiline 
          placeholder="Additional details..." 
          placeholderTextColor="#666"
        />

        <TouchableOpacity style={CommonStyles.button} onPress={handleSave}>
          <Text style={CommonStyles.buttonText}>Save Card</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={CommonStyles.secondaryButton} onPress={() => router.back()}>
          <Text style={CommonStyles.secondaryButtonText}>Cancel</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
