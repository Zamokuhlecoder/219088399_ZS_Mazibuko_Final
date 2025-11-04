import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useAuth } from '../../context/AuthContext';

export default function ForgotPasswordScreen({ navigation }) {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');

  const handle = async () => {
    try {
      await resetPassword(email);
      Alert.alert('Password reset email sent');
      navigation.navigate('SignIn');
    } catch (e) {
      Alert.alert('Error', e.message || String(e));
    }
  };

  return (
    <View style={{ padding:16, flex:1, justifyContent:'center' }}>
      <Text>Email</Text>
      <TextInput value={email} onChangeText={setEmail} style={{ borderWidth:1, padding:8, marginBottom:8 }} keyboardType="email-address" />
      <Button title="Send reset email" onPress={handle} />
    </View>
  );
}