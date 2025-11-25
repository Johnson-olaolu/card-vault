import * as Clipboard from 'expo-clipboard';
import { useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, FlatList, Modal, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CommonStyles, Theme } from '../constants/Styles';
import { Card, Storage } from '../utils/storage';

export default function CardListScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const pin = params.pin as string;

  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isModalVisible, setModalVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useFocusEffect(
    React.useCallback(() => {
      if (pin) {
        loadCards();
      }
    }, [pin])
  );

  const loadCards = async () => {
    const loadedCards = await Storage.getCards(pin);
    setCards(loadedCards);
  };

  const handleCardPress = (card: Card) => {
    setSelectedCard(card);
    setRevealed(false);
    setModalVisible(true);
  };

  const copyToClipboard = async (text: string, label: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert('Copied', `${label} copied to clipboard.`);
  };

  const renderItem = ({ item }: { item: Card }) => (
    <TouchableOpacity style={CommonStyles.card} onPress={() => handleCardPress(item)}>
      <Text style={[Theme.typography.subHeader, { color: Theme.colors.primary }]}>{item.name}</Text>
      <Text style={Theme.typography.body}>{item.type}</Text>
      <Text style={[Theme.typography.body, { marginTop: 8, fontFamily: 'Courier' }]}>
        {Storage.maskCardNumber(item.number)}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={CommonStyles.container}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <Text style={Theme.typography.header}>My Cards</Text>
        <TouchableOpacity 
          style={{ padding: 8, backgroundColor: Theme.colors.surface, borderRadius: 20 }}
          onPress={() => router.push({ pathname: '/profile', params: { pin } })}
        >
          <Text style={{ fontSize: 20 }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={cards}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <View style={{ alignItems: 'center', marginTop: 50 }}>
            <Text style={Theme.typography.subHeader}>No cards saved yet.</Text>
          </View>
        }
      />

      <TouchableOpacity 
        style={[CommonStyles.button, { position: 'absolute', bottom: 30, right: 20, width: 60, height: 60, borderRadius: 30 }]}
        onPress={() => router.push({ pathname: '/add', params: { pin } })}
      >
        <Text style={{ fontSize: 30, color: '#000' }}>+</Text>
      </TouchableOpacity>

      {/* Card Detail Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedCard && (
              <>
                <Text style={[Theme.typography.header, { marginBottom: 20, color: Theme.colors.primary }]}>
                  {selectedCard.name}
                </Text>

                <View style={styles.detailRow}>
                  <Text style={Theme.typography.label}>Card Number</Text>
                  <TouchableOpacity onPress={() => setRevealed(!revealed)}>
                    <Text style={styles.sensitiveText}>
                      {revealed ? selectedCard.number : Storage.maskCardNumber(selectedCard.number)}
                    </Text>
                  </TouchableOpacity>
                  {revealed && (
                    <TouchableOpacity onPress={() => copyToClipboard(selectedCard.number, 'Card Number')}>
                      <Text style={styles.copyText}>COPY</Text>
                    </TouchableOpacity>
                  )}
                </View>

                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View style={styles.detailRow}>
                    <Text style={Theme.typography.label}>Expiry</Text>
                    <Text style={Theme.typography.body}>{selectedCard.expiry}</Text>
                  </View>
                  <View style={styles.detailRow}>
                    <Text style={Theme.typography.label}>CVV</Text>
                    <TouchableOpacity onPress={() => setRevealed(!revealed)}>
                      <Text style={styles.sensitiveText}>
                        {revealed ? selectedCard.cvv : '•••'}
                      </Text>
                    </TouchableOpacity>
                    {revealed && (
                      <TouchableOpacity onPress={() => copyToClipboard(selectedCard.cvv, 'CVV')}>
                        <Text style={styles.copyText}>COPY</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>

                {selectedCard.notes ? (
                  <View style={styles.detailRow}>
                    <Text style={Theme.typography.label}>Notes</Text>
                    <Text style={Theme.typography.body}>{selectedCard.notes}</Text>
                  </View>
                ) : null}

                <TouchableOpacity 
                  style={[CommonStyles.button, { marginTop: 20 }]} 
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={CommonStyles.buttonText}>Close</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: Theme.colors.backdrop,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    backgroundColor: Theme.colors.surface,
    borderRadius: Theme.borderRadius.large,
    padding: Theme.spacing.large,
    elevation: 5,
  },
  detailRow: {
    marginBottom: Theme.spacing.medium,
  },
  sensitiveText: {
    fontSize: 20,
    color: Theme.colors.text,
    fontFamily: 'Courier',
    letterSpacing: 2,
  },
  copyText: {
    color: Theme.colors.secondary,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 4,
  }
});
