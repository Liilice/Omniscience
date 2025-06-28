import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Tabs from './Tabs';
import Auth from '../screens/auth/AuthScreen'; 
import type { RootStackParamList } from '../type/AppScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainStack = () => {
    
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="Auth" component={Auth} />
    </Stack.Navigator>
  );
};

export default MainStack;
