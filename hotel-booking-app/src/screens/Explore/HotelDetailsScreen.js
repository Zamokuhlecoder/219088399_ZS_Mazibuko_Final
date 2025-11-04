import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, FlatList, Alert } from 'react-native';
import AddReviewModal from '../Booking/AddReviewModal';
import { useAuth } from '../../context/AuthContext';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { fetchWeatherForCity } from '../../services/api';

export default function HotelDetailsScreen({ route, navigation }) {
  const { hotel } = route.params;
  const { user } = useAuth();
  const [reviews, setReviews] = useState([
    { id: '1', userName: 'Alice', rating: 5, text: 'Amazing stay' },
    { id: '2', userName: 'Bob', rating: 4, text: 'Nice hotel' },
  ]);
  const [modalVisible, setModalVisible] = useState(false);
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setWeatherLoading(true);
      const w = await fetchWeatherForCity(hotel.location);
      setWeather(w);
      setWeatherLoading(false);
    })();
  }, []);

  const handleAddReview = async (rating, text) => {
    const review = { userId: user?.uid || 'guest', userName: user?.displayName || 'Guest', rating, text, createdAt: new Date() };
    setReviews((p) => [review, ...p]);
    try {
      await addDoc(collection(db, 'hotels', hotel.id, 'reviews'), review);
    } catch (e) {
      console.warn('Could not save review', e);
    }
    setModalVisible(false);
  };

  return (
    <View style={{ flex:1 }}>
      <Image source={hotel.image} style={{ width:'100%', height:220 }} />
      <View style={{ padding:12 }}>
        <Text style={{ fontSize:20, fontWeight:'bold' }}>{hotel.name}</Text>
        <Text>{hotel.location}</Text>
        <Text>{hotel.rating} ⭐</Text>
        <Text>${hotel.price}/night</Text>
        <Button title="Book Now" onPress={() => {
          if (!user) {
            Alert.alert('Sign in required', 'Please sign in to book', [{ text: 'Sign In', onPress: () => navigation.navigate('SignIn') }]);
            return;
          }
          navigation.navigate('Booking', { hotel });
        }} />
        <Text style={{ marginTop:12, fontWeight:'bold' }}>Weather</Text>
        {weatherLoading ? (
          <Text>Loading weather...</Text>
        ) : weather ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* show local icon.png if exists */}
            <Image source={require('../../../assets/icon.png')} style={{ width:36, height:36, marginRight:8 }} />
            <Text>{`${weather.description} • ${weather.temp}°C`}</Text>
          </View>
        ) : (
          <Text style={{ color: '#888' }}>Weather unavailable</Text>
        )}
      </View>

      <View style={{ padding:12 }}>
        <Text style={{ fontSize:18 }}>Reviews</Text>
        <Button title="Add Review" onPress={() => {
          if (!user) { navigation.navigate('SignIn'); return; }
          setModalVisible(true);
        }} />
        <FlatList
          data={reviews}
          keyExtractor={(item, idx) => idx.toString()}
          renderItem={({ item }) => (
            <View style={{ marginTop:8, backgroundColor:'#fff', padding:8, borderRadius:6 }}>
              <Text style={{ fontWeight:'bold' }}>{item.userName}</Text>
              <Text>{'★'.repeat(item.rating)}</Text>
              <Text>{item.text}</Text>
            </View>
          )}
        />
      </View>

      <AddReviewModal visible={modalVisible} onClose={() => setModalVisible(false)} onSubmit={handleAddReview} />
    </View>
  );
}