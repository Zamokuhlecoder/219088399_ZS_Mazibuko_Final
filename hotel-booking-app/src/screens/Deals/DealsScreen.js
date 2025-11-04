import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
} from 'react-native';
import { fetchDeals } from '../../services/api';
import theme from '../../theme';

const { width } = Dimensions.get('window');
const CARD_MARGIN = 12;
const NUM_COLS = 2;
const CARD_WIDTH = (width - CARD_MARGIN * (NUM_COLS + 1)) / NUM_COLS;

export default function DealsScreen() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const d = await fetchDeals();
        if (!mounted) return;
        setItems(Array.isArray(d) ? d.slice(0, 12) : []);
      } catch (e) {
        console.warn('Deals failed', e);
        if (!mounted) return;
        setItems([]);
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const renderCard = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={() => Alert.alert(item.title, `Price: $${item.price}\n
Tap OK to continue.`, [{ text: 'OK' }])}>
      <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={2}>{item.title}</Text>
        <View style={styles.rowBetween}>
          <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
          <Text style={styles.rating}>{item.rating?.rate ?? '–'} ⭐</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) return (
    <View style={styles.center}><ActivityIndicator size="large" color={theme.colors.primary} /></View>
  );

  if (!items || items.length === 0) return (
    <View style={styles.center}><Text style={styles.empty}>No deals available right now.</Text></View>
  );

  return (
    <View style={styles.screen}>
      <FlatList
        data={items}
        keyExtractor={(i) => String(i.id)}
        renderItem={renderCard}
        numColumns={NUM_COLS}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.colWrap}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.background },
  list: { padding: CARD_MARGIN },
  colWrap: { justifyContent: 'space-between', marginBottom: CARD_MARGIN },
  card: { width: CARD_WIDTH, backgroundColor: theme.colors.card, borderRadius: 12, overflow: 'hidden', shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  image: { width: '100%', height: CARD_WIDTH * 0.7, backgroundColor: '#eee' },
  cardBody: { padding: 10 },
  cardTitle: { fontSize: 13, fontWeight: '700', color: theme.colors.text, marginBottom: 8 },
  price: { color: theme.colors.primary, fontWeight: '800' },
  rating: { color: theme.colors.muted, fontSize: 12 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  empty: { color: theme.colors.muted },
});