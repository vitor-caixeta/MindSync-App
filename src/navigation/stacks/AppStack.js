import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../screens/HomeScreen';
import ProfileTestStack from './ProfileTestStack';

const Stack = createNativeStackNavigator();

export default function AppStack(){
  return (
    <Stack.Navigator screenOptions={{ headerShown:false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="ProfileTest" component={ProfileTestStack} />
    </Stack.Navigator>
  );
}
