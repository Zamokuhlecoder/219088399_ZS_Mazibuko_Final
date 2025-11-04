import React from 'react';
import { TouchableOpacity, View, Text, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HotelCard({ hotel, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={{ margin:12, backgroundColor:'#fff', borderRadius:12, overflow:'hidden', elevation:4 }}>
      <Image source={hotel.image} style={{ width:'100%', height:180 }} resizeMode="cover" />
      <View style={{ padding:14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize:18, fontWeight:'700' }}>{hotel.name}</Text>
          <Ionicons name="heart-outline" size={22} color="#f6b400" />
        </View>
        <Text style={{ color: '#666', marginTop:4 }}>{hotel.location}</Text>
        <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginTop:8 }}>
          <Text style={{ color:'#333' }}>{hotel.rating} ⭐</Text>
          <Text style={{ fontWeight:'700', color:'#0b486b' }}>${hotel.price}/night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}