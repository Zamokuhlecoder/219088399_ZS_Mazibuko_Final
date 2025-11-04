import React, { useState } from 'react';
import { Modal, View, TextInput, Button, Text } from 'react-native';

export default function AddReviewModal({ visible, onClose, onSubmit }) {
  const [rating, setRating] = useState('5');
  const [text, setText] = useState('');

  const submit = () => {
    const r = Math.min(5, Math.max(1, parseInt(rating, 10) || 5));
    onSubmit(r, text);
    setText('');
    setRating('5');
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={{ flex:1, justifyContent:'center', backgroundColor:'rgba(0,0,0,0.4)' }}>
        <View style={{ margin:20, padding:16, backgroundColor:'#fff', borderRadius:8 }}>
          <Text style={{ fontWeight:'bold', marginBottom:8 }}>Write a review</Text>
          <Text>Rating (1-5)</Text>
          <TextInput keyboardType="numeric" value={rating} onChangeText={setRating} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
          <Text>Review</Text>
          <TextInput value={text} onChangeText={setText} multiline style={{ borderWidth:1, padding:8, minHeight:80, marginBottom:8 }} />
          <Button title="Submit" onPress={submit} />
          <Button title="Cancel" onPress={onClose} color="gray" />
        </View>
      </View>
    </Modal>
  );
}