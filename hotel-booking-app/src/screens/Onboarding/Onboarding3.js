import React from 'react';
import { View, Text, Image, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { auth } from '../../services/firebase';

export default function Onboarding3({ navigation }) {
  const finish = async () => {
    await AsyncStorage.setItem('hasSeenOnboarding', 'true');
    // If user logged in, mark seenOnboarding in Firestore
    if (auth && auth.currentUser) {
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid), { seenOnboarding: true }, { merge: true });
      } catch (e) {
        console.warn('Could not set seenOnboarding', e);
      }
    }
    
    if (auth && auth.currentUser) {
      navigation.reset({ index: 0, routes: [{ name: 'Explore' }]});
    } else {
      navigation.reset({ index: 0, routes: [{ name: 'SignIn' }]});
    }
  };

  return (
    <View style={{ flex:1, alignItems:'center', justifyContent:'center', padding:16 }}>
  {/* Use existing hotel3.png as a placeholder for onboarding */}
  <Image source={require('../../../assets/hotel3.png')} style={{ width:240, height:240 }} />
      <Text style={{ fontSize:24, marginTop:12 }}>Write Reviews</Text>
      <Text style={{ textAlign:'center', marginTop:8 }}>Share experiences and read other guest reviews</Text>
      <Button title="Get Started" onPress={finish} />
    </View>
  );
}