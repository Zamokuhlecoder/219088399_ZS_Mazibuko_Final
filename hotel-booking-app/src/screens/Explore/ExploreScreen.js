import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, TouchableOpacity, TextInput } from 'react-native';
import HotelCard from '../../components/HotelCard';


const SAMPLE_HOTELS = [
  { id: 'h1', name: 'Citadines Berawa', location: 'Bandung', rating: 4.9, price: 35, image: require('../../../assets/hotel1.png') },
  { id: 'h2', name: 'Pullman Legian Bali', location: 'Bali', rating: 4.8, price: 120, image: require('../../../assets/hotel2.png') },
  { id: 'h3', name: 'Seminyak Nusa Penida', location: 'Bali', rating: 4.5, price: 80, image: require('../../../assets/hotel3.png') },
];

export default function ExploreScreen({ navigation }) {
  const [hotels] = useState(SAMPLE_HOTELS);
  const [sortBy, setSortBy] = useState(null);

  const sorted = useMemo(() => {
    if (sortBy === 'price') return [...hotels].sort((a,b) => a.price - b.price);
    if (sortBy === 'rating') return [...hotels].sort((a,b) => b.rating - a.rating);
    return hotels;
  }, [hotels, sortBy]);

  return (
    <View style={{ flex:1 }}>
      <View style={{ padding:12 }}>
        <TextInput placeholder="Search where you want to stay" value={''} onChangeText={() => {}} style={{ backgroundColor:'#fff', padding:12, borderRadius:10, elevation:2 }} />
        <View style={{ flexDirection:'row', justifyContent:'space-around', paddingVertical:8 }}>
          <TouchableOpacity onPress={() => setSortBy('price')}><Text style={{ color:'#0b486b' }}>Sort price</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setSortBy('rating')}><Text style={{ color:'#0b486b' }}>Sort rating</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => setSortBy(null)}><Text style={{ color:'#888' }}>Clear</Text></TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={sorted}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <HotelCard hotel={item} onPress={() => navigation.navigate('HotelDetails', { hotel: item })} />}
        contentContainerStyle={{ paddingBottom: 24 }}
      />
    </View>
  );
}