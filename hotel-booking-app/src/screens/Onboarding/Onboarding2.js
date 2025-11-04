import React from 'react';
import { View, Text, Image, Button } from 'react-native';

export default function Onboarding2({ navigation }) {
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding:16 }}>
  {}
  <Image source={require('../../../assets/hotel2.png')} style={{ width:240, height:240 }} />
      <Text style={{ fontSize:24, marginTop:12 }}>Easy bookings</Text>
      <Text style={{ textAlign:'center', marginTop:8 }}>Select dates and reserve rooms in a few taps</Text>
      <Button title="Next" onPress={() => navigation.navigate('Onboarding3')} />
    </View>
  );
}