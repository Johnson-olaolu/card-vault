import AsyncStorage from '@react-native-async-storage/async-storage';

const PIN_KEY = '@card_vault_pin';
const CARDS_KEY = '@card_vault_cards';

export interface Card {
  id: string;
  name: string;
  type: string;
  number: string;
  expiry: string;
  cvv: string;
  notes: string;
}

// Simple hash for PIN
const hashPin = (pin: string): string => {
  let hash = 5381;
  for (let i = 0; i < pin.length; i++) {
    hash = ((hash << 5) + hash) + pin.charCodeAt(i);
  }
  return hash.toString();
};

// Simulated Encryption using Base64 and PIN
const encryptData = (data: any, pin: string): string | null => {
  try {
    const jsonString = JSON.stringify(data);
    let result = '';
    for (let i = 0; i < jsonString.length; i++) {
      result += String.fromCharCode(jsonString.charCodeAt(i) ^ pin.charCodeAt(i % pin.length));
    }
    return btoa(result);
  } catch (e) {
    console.error("Encryption failed", e);
    return null;
  }
};

const decryptData = (encryptedData: string, pin: string): any | null => {
  try {
    const decoded = atob(encryptedData);
    let result = '';
    for (let i = 0; i < decoded.length; i++) {
      result += String.fromCharCode(decoded.charCodeAt(i) ^ pin.charCodeAt(i % pin.length));
    }
    return JSON.parse(result);
  } catch (e) {
    console.error("Decryption failed", e);
    return null;
  }
};

export const Storage = {
  // PIN Management
  hasPin: async (): Promise<boolean> => {
    const pinHash = await AsyncStorage.getItem(PIN_KEY);
    return pinHash !== null;
  },

  verifyPin: async (inputPin: string): Promise<boolean> => {
    const storedHash = await AsyncStorage.getItem(PIN_KEY);
    return hashPin(inputPin) === storedHash;
  },

  savePin: async (pin: string): Promise<void> => {
    const hash = hashPin(pin);
    await AsyncStorage.setItem(PIN_KEY, hash);
  },

  // Card Management
  getCards: async (pin: string): Promise<Card[]> => {
    const encryptedCards = await AsyncStorage.getItem(CARDS_KEY);
    if (!encryptedCards) return [];
    return decryptData(encryptedCards, pin) || [];
  },

  saveCards: async (cards: Card[], pin: string): Promise<boolean> => {
    const encryptedCards = encryptData(cards, pin);
    if (encryptedCards) {
      await AsyncStorage.setItem(CARDS_KEY, encryptedCards);
      return true;
    }
    return false;
  },
  
  // Helper to mask card number
  maskCardNumber: (number: string): string => {
    if (!number || number.length < 4) return number;
    return `•••• •••• •••• ${number.slice(-4)}`;
  }
};
