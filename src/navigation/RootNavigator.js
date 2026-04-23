import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import AuthNavigator from './AuthNavigator';
import VictimNavigator from './VictimNavigator';
import VolunteerNavigator from './VolunteerNavigator';
import AdminNavigator from './AdminNavigator';
import { colors } from '../theme/colors';

const RootNavigator = () => {
  const { user, booting } = useAuth();

  // While restoring session from storage, show a minimal splash
  if (booting) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.primary, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#fff" />
      </View>
    );
  }

  const renderApp = () => {
    if (!user) return <AuthNavigator />;
    switch (user.role) {
      case 'victim':    return <VictimNavigator />;
      case 'volunteer': return <VolunteerNavigator />;
      case 'admin':     return <AdminNavigator />;
      default:          return <AuthNavigator />;
    }
  };

  return (
    <NavigationContainer>
      {renderApp()}
    </NavigationContainer>
  );
};

export default RootNavigator;
