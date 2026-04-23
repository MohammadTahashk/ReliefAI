import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import VictimHomeScreen       from '../screens/victim/VictimHomeScreen';
import IncidentTrackingScreen from '../screens/victim/IncidentTrackingScreen';
import SafetyTipsScreen       from '../screens/shared/SafetyTipsScreen';
import EmergencyContactsScreen from '../screens/shared/EmergencyContactsScreen';
import ProfileScreen          from '../screens/shared/ProfileScreen';
import NotificationsScreen    from '../screens/shared/NotificationsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const HomeStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="VictimHome"        component={VictimHomeScreen} />
    <Stack.Screen name="IncidentTracking"  component={IncidentTrackingScreen} />
    <Stack.Screen name="Notifications"     component={NotificationsScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
  </Stack.Navigator>
);

const TAB_ICONS = { Home: 'home', Safety: 'shield-checkmark', Contacts: 'call', Profile: 'person' };

const VictimNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: '#BDBDBD',
      tabBarStyle: {
        borderTopWidth: 1, borderTopColor: '#EEEEEE',
        paddingBottom: 6, paddingTop: 5, height: 56,
        backgroundColor: '#fff',
      },
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
      tabBarIcon: ({ color, focused }) => (
        <Ionicons name={focused ? TAB_ICONS[route.name] : TAB_ICONS[route.name] + '-outline'} size={22} color={color} />
      ),
    })}
  >
    <Tab.Screen name="Home"     component={HomeStack} />
    <Tab.Screen name="Safety"   component={SafetyTipsScreen} />
    <Tab.Screen name="Contacts" component={EmergencyContactsScreen} />
    <Tab.Screen name="Profile"  component={ProfileStack} />
  </Tab.Navigator>
);

export default VictimNavigator;
