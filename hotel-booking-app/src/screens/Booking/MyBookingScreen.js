import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { collection, getDocs, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../../services/firebase';

export default function MyBookingScreen() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setBookings([]);
      setLoading(false);
      return;
    }

    // Use real-time listener so bookings update immediately
    const bookingsRef = collection(db, 'users', user.uid, 'bookings');
    const q = query(bookingsRef, orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(q, (snap) => {
      setBookings(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }, (err) => {
      console.warn('Bookings onSnapshot error', err);
      setLoading(false);
    });

    return () => unsub();
  }, [user]);

  if (!user) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><Text>Please sign in.</Text></View>;

  if (loading) return <View style={{flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator /></View>;

  return (
    <View style={{ flex:1, padding:12 }}>
      {bookings.length === 0 ? (
        <View style={{ flex:1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#666' }}>You have no bookings yet. Explore hotels and make a booking.</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={{ padding:12, backgroundColor:'#fff', marginBottom:8, borderRadius:6 }}>
              <Text style={{ fontWeight:'bold' }}>{item.hotelName}</Text>
              <Text>{item.checkIn ? new Date(item.checkIn).toLocaleDateString() : ''} → {item.checkOut ? new Date(item.checkOut).toLocaleDateString() : ''}</Text>
              <Text>Total: ${item.total}</Text>
            </View>
          )}
        />
      )}
    </View>
  );
}