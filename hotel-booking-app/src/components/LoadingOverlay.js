import React from 'react';
import { View, ActivityIndicator, Text, Modal } from 'react-native';

export default function LoadingOverlay({ visible = false, message = 'Please wait...' }) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.35)', justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ width: 160, padding: 16, backgroundColor: '#fff', borderRadius: 12, alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#f6b400" />
          <Text style={{ marginTop: 12, color: '#333', textAlign: 'center' }}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
}
