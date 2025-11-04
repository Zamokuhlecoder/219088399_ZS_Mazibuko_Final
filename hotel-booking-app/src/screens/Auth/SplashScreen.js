import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import theme from '../../theme';

export default function SplashScreen({ navigation }) {
  return (
    <View style={{ flex:1, backgroundColor: theme.colors.primary, justifyContent:'center', alignItems:'center' }}>
      <Image source={require('../../../assets/icon.png')} style={{ width:140, height:140, marginBottom:20, borderRadius:18 }} />
      <Text style={{ color:'#fff', fontSize:28, fontWeight:'700' }}>Welcome to StayEasy</Text>
      <Text style={{ color:'#fff', marginTop:8, opacity:0.95 }}>Find and book the best hotels</Text>

      <View style={{ marginTop:30, width:'80%' }}>
        <TouchableOpacity onPress={() => navigation.navigate('SignIn')} style={{ backgroundColor: '#fff', padding:14, borderRadius:10, alignItems:'center' }}>
          <Text style={{ color: theme.colors.primary, fontWeight:'700' }}>Sign In</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.navigate('SignUp')} style={{ marginTop:12, backgroundColor: '#fff', padding:14, borderRadius:10, alignItems:'center', borderWidth:1, borderColor: theme.colors.accent }}>
          <Text style={{ color: theme.colors.accent, fontWeight:'700' }}>Create Account</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
