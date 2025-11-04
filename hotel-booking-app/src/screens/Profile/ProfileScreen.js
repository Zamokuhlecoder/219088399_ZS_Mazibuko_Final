import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, Image } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { doc, updateDoc, getDocs, collection } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { updateProfile } from 'firebase/auth';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const [name, setName] = useState(user?.displayName || '');
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;
    setName(user.displayName || '');
    (async () => {
      const snap = await getDocs(collection(db, 'users', user.uid, 'bookings'));
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    })();
  }, [user]);

  const save = async () => {
    if (!user) return;
    try {
      await updateProfile(user, { displayName: name });
      await updateDoc(doc(db, 'users', user.uid), { name }, { merge: true });
      Alert.alert('Saved');
    } catch (e) {
      Alert.alert('Error', e.message || String(e));
    }
  };

  if (!user) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><Text>Please sign in</Text></View>;

  return (
    <View style={{ flex:1, backgroundColor:'#f4f7fb' }}>
      <View style={{ height:160, backgroundColor:'#0b486b', justifyContent:'center', alignItems:'center' }}>
        <Image source={require('../../../assets/hotel1.png')} style={{ width:84, height:84, borderRadius:42, borderWidth:2, borderColor:'#fff' }} />
        <Text style={{ color:'#fff', fontSize:20, marginTop:8 }}>{user.displayName || 'No name'}</Text>
        <Text style={{ color:'#fff', opacity:0.9 }}>{user.email}</Text>
      </View>
      <View style={{ padding:12 }}>
        <Text style={{ fontWeight:'700' }}>Profile</Text>
        <TextInput value={name} onChangeText={setName} style={{ borderWidth:1, padding:12, borderRadius:8, marginTop:8, backgroundColor:'#fff' }} />
        <TouchableOpacity onPress={save} style={{ marginTop:10, backgroundColor:'#f6b400', padding:12, borderRadius:8, alignItems:'center' }}>
          <Text style={{ color:'#fff', fontWeight:'700' }}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => signOut()} style={{ marginTop:10, backgroundColor:'#ff6b6b', padding:12, borderRadius:8, alignItems:'center' }}>
          <Text style={{ color:'#fff', fontWeight:'700' }}>Logout</Text>
        </TouchableOpacity>

        <Text style={{ marginTop:18, fontSize:16, fontWeight:'700' }}>Your bookings:</Text>
        <FlatList data={bookings} keyExtractor={(i) => i.id} renderItem={({ item }) => (
          <View style={{ padding:12, backgroundColor:'#fff', marginTop:8, borderRadius:8 }}>
            <Text style={{ fontWeight:'700' }}>{item.hotelName}</Text>
            <Text style={{ color:'#666' }}>{item.checkIn ? new Date(item.checkIn).toLocaleDateString() : ''} - {item.checkOut ? new Date(item.checkOut).toLocaleDateString() : ''}</Text>
          </View>
        )} />
      </View>
    </View>
  );
}