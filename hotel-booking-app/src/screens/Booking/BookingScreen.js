import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, ActivityIndicator, Image, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useAuth } from '../../context/AuthContext';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { differenceInDays, format } from 'date-fns';
import LoadingOverlay from '../../components/LoadingOverlay';
import theme from '../../theme';

export default function BookingScreen({ route, navigation }) {
  const { hotel } = route.params;
  const { user } = useAuth();
  const [checkIn, setCheckIn] = useState(new Date());
  const [checkOut, setCheckOut] = useState(new Date(Date.now() + 24*60*60*1000));
  const [rooms, setRooms] = useState(1);
  const [showCheckInPicker, setShowCheckInPicker] = useState(false);
  const [showCheckOutPicker, setShowCheckOutPicker] = useState(false);

  const nights = Math.max(1, differenceInDays(checkOut, checkIn) || 1);
  const total = nights * hotel.price * rooms;

  const confirm = async () => {
    if (!user) { Alert.alert('Please sign in'); navigation.navigate('SignIn'); return; }
    if (checkOut <= checkIn) { Alert.alert('Check-out must be after check-in'); return; }
    const booking = {
      hotelId: hotel.id,
      hotelName: hotel.name,
      checkIn: checkIn.toISOString(),
      checkOut: checkOut.toISOString(),
      rooms,
      nights,
      total,
      createdAt: new Date(),
    };
    try {
      setSaving(true);
      await addDoc(collection(db, 'users', user.uid, 'bookings'), booking);
      setSaving(false);
      // show success state then navigate
      Alert.alert('Success', 'Booking confirmed', [{ text: 'OK', onPress: () => navigation.navigate('MyBooking') }]);
    } catch (e) {
      setSaving(false);
      Alert.alert('Booking failed', e.message || String(e));
    }
  };
  const [saving, setSaving] = useState(false);

  const subtotal = nights * hotel.price * rooms;
  const tax = subtotal * 0.1; // example 10% tax
  const grandTotal = subtotal + tax;

  const canConfirm = !saving && checkOut > checkIn && rooms > 0;

  return (
    <View style={styles.container}>
      <Image source={hotel.image} style={styles.hero} />
      <View style={styles.content}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        <Text style={styles.hotelLocation}>{hotel.location}</Text>

        <View style={styles.row}> 
          <View style={styles.dateCol}>
            <Text style={styles.label}>Check-in</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowCheckInPicker(true)}>
              <Text style={styles.dateText}>{format(checkIn, 'EEE, MMM d')}</Text>
            </TouchableOpacity>
            {showCheckInPicker && (
              <DateTimePicker value={checkIn} mode="date" display="default" onChange={(e,d) => { setShowCheckInPicker(false); if (d) setCheckIn(d); }} />
            )}
          </View>

          <View style={styles.dateCol}>
            <Text style={styles.label}>Check-out</Text>
            <TouchableOpacity style={styles.dateButton} onPress={() => setShowCheckOutPicker(true)}>
              <Text style={styles.dateText}>{format(checkOut, 'EEE, MMM d')}</Text>
            </TouchableOpacity>
            {showCheckOutPicker && (
              <DateTimePicker value={checkOut} mode="date" display="default" onChange={(e,d) => { setShowCheckOutPicker(false); if (d) setCheckOut(d); }} />
            )}
          </View>
        </View>

        <View style={styles.roomsRow}>
          <Text style={styles.label}>Rooms</Text>
          <View style={styles.stepper}>
            <TouchableOpacity onPress={() => setRooms((r) => Math.max(1, r - 1))} style={styles.stepBtn}><Text style={styles.stepText}>−</Text></TouchableOpacity>
            <Text style={styles.roomCount}>{rooms}</Text>
            <TouchableOpacity onPress={() => setRooms((r) => r + 1)} style={styles.stepBtn}><Text style={styles.stepText}>+</Text></TouchableOpacity>
          </View>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Nights</Text><Text style={styles.summaryValue}>{nights}</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Price / night</Text><Text style={styles.summaryValue}>${hotel.price.toFixed(2)}</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Rooms</Text><Text style={styles.summaryValue}>{rooms}</Text></View>
          <View style={styles.summaryRow}><Text style={[styles.summaryLabel,{fontWeight:'700'}]}>Subtotal</Text><Text style={[styles.summaryValue,{fontWeight:'700'}]}>${subtotal.toFixed(2)}</Text></View>
          <View style={styles.summaryRow}><Text style={styles.summaryLabel}>Tax (10%)</Text><Text style={styles.summaryValue}>${tax.toFixed(2)}</Text></View>
          <View style={[styles.summaryRow,{marginTop:8}]}>
            <Text style={[styles.summaryLabel,{fontSize:18,fontWeight:'800'}]}>Total</Text>
            <Text style={[styles.summaryValue,{fontSize:18,fontWeight:'800',color:theme.colors.primary}]}>${grandTotal.toFixed(2)}</Text>
          </View>
        </View>

        <TouchableOpacity onPress={confirm} style={[styles.confirmBtn, !canConfirm ? styles.btnDisabled : null]} disabled={!canConfirm}>
          {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.confirmText}>Confirm Booking</Text>}
        </TouchableOpacity>
      </View>

      <LoadingOverlay visible={saving} message="Saving booking..." />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: theme.colors.background },
  hero: { width: '100%', height: 200, backgroundColor: '#eee' },
  content: { padding: 16 },
  hotelName: { fontSize: 20, fontWeight: '800', color: theme.colors.text },
  hotelLocation: { color: theme.colors.muted, marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  dateCol: { flex: 1, marginRight: 8 },
  label: { color: theme.colors.muted, marginBottom: 6, fontWeight:'600' },
  dateButton: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#f0f0f0' },
  dateText: { color: theme.colors.text },
  roomsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  stepper: { flexDirection: 'row', alignItems: 'center' },
  stepBtn: { backgroundColor: theme.colors.primary, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  stepText: { color: '#fff', fontSize: 18, fontWeight: '700' },
  roomCount: { marginHorizontal: 12, fontSize: 16, fontWeight: '700' },
  summaryCard: { marginTop: 16, backgroundColor: '#fff', padding: 12, borderRadius: 10, shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  summaryLabel: { color: theme.colors.muted },
  summaryValue: { color: theme.colors.text },
  confirmBtn: { marginTop: 18, backgroundColor: theme.colors.primary, padding: 14, borderRadius: 10, alignItems: 'center' },
  confirmText: { color: '#fff', fontWeight: '800' },
  btnDisabled: { opacity: 0.6 },
});