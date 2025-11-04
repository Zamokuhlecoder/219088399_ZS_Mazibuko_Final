import React from 'react';
import { View, Text, Image, Button } from 'react-native';

export default function Onboarding1({ navigation }) {
  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding:16 }}>
      {}
      <Image source={require('../../../assets/hotel1.png')} style={{ width:240, height:240 }} />
      <Text style={{ fontSize:24, marginTop:12 }}>Discover hotels</Text>
      <Text style={{ textAlign:'center', marginTop:8 }}>Browse hotels, see prices and ratings</Text>
      <Button title="Next" onPress={() => navigation.navigate('Onboarding2')} />
    </View>
  );
}