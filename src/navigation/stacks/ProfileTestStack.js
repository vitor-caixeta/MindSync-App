import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Step1 from '../../screens/profileTest/Step1';
import Step2 from '../../screens/profileTest/Step2';
import Step3 from '../../screens/profileTest/Step3';
import Resultado from '../../screens/profileTest/Resultado';

const Stack = createNativeStackNavigator();

export default function ProfileTestStack(){
  return (
    <Stack.Navigator screenOptions={{ headerShown:false }}>
      <Stack.Screen name="Step1" component={Step1} />
      <Stack.Screen name="Step2" component={Step2} />
      <Stack.Screen name="Step3" component={Step3} />
      <Stack.Screen name="Resultado" component={Resultado} />
    </Stack.Navigator>
  );
}
