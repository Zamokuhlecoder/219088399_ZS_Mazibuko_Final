// src/navigation/AppTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ExploreScreen from '../screens/Explore/ExploreScreen';
import DealsScreen from '../screens/Deals/DealsScreen';
import MyBookingScreen from '../screens/Booking/MyBookingScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import HotelDetailsScreen from '../screens/Explore/HotelDetailsScreen';
import BookingScreen from '../screens/Booking/BookingScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ExploreStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: Platform.OS === 'ios' ? 'slide_from_right' : 'fade',
      }}
    >
      <Stack.Screen name="ExploreMain" component={ExploreScreen} />
      <Stack.Screen name="HotelDetails" component={HotelDetailsScreen} />
      <Stack.Screen name="Booking" component={BookingScreen} />
    </Stack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#f6b400',
        tabBarInactiveTintColor: '#7b7b7b',
        tabBarStyle: { height: 60, paddingBottom: 6 },
        tabBarIcon: ({ color, size }) => {
          let iconName = 'ellipse';
          if (route.name === 'Explore') iconName = 'search-outline';
          if (route.name === 'Deals') iconName = 'pricetags-outline';
          if (route.name === 'MyBooking') iconName = 'calendar-outline';
          if (route.name === 'Profile') iconName = 'person-circle-outline';
          return <Ionicons name={iconName} size={size || 22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Explore" component={ExploreStack} />
      <Tab.Screen name="Deals" component={DealsScreen} />
      <Tab.Screen name="MyBooking" component={MyBookingScreen} options={{ title: 'My Booking' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}