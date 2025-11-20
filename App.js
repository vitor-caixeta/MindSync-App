import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/context/AuthContext';
import { ProfileTestProvider } from './src/context/ProfileTestContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App(){
  return (
    <AuthProvider>
      <ProfileTestProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </ProfileTestProvider>
    </AuthProvider>
  );
}
