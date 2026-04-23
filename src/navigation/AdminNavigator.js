import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

import NGODashboard       from '../screens/admin/NGODashboard';
import NGOIncidentList    from '../screens/admin/NGOIncidentList';
import NGOIncidentDetail  from '../screens/admin/NGOIncidentDetail';
import TeamAssignmentScreen from '../screens/admin/TeamAssignmentScreen';
import ProfileScreen      from '../screens/shared/ProfileScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab   = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const DashboardStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="NGODashboard"  component={NGODashboard} />
    <Stack.Screen name="Notifications" component={NotificationsScreen} />
  </Stack.Navigator>
);

const IncidentsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="NGOIncidentList"   component={NGOIncidentList} />
    <Stack.Screen name="NGOIncidentDetail" component={NGOIncidentDetail} />
    <Stack.Screen name="TeamAssignment"    component={TeamAssignmentScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
  </Stack.Navigator>
);

const TAB_ICONS = { Dashboard: 'analytics', Incidents: 'list', Profile: 'person' };

const AdminNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: colors.secondary,
      tabBarInactiveTintColor: '#BDBDBD',
      tabBarStyle: { borderTopWidth: 1, borderTopColor: '#EEEEEE', paddingBottom: 6, paddingTop: 5, height: 56, backgroundColor: '#fff' },
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600', marginTop: -2 },
      tabBarIcon: ({ color, focused }) => (
        <Ionicons name={focused ? TAB_ICONS[route.name] : TAB_ICONS[route.name] + '-outline'} size={22} color={color} />
      ),
    })}
  >
    <Tab.Screen name="Dashboard" component={DashboardStack} />
    <Tab.Screen name="Incidents" component={IncidentsStack} />
    <Tab.Screen name="Profile"   component={ProfileStack} />
  </Tab.Navigator>
);

export default AdminNavigator;
