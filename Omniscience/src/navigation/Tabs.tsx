
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import Home from './Home';
import Profil from './Profil';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from '../type/appScreen';

const Tab = createBottomTabNavigator<RootStackParamList>();

const Tabs = () => {
  return (
    <NavigationContainer>
      {/* <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />
      <Stack.Screen
        name="Profil"
        component={ProfilScreen}
      />
    </Stack.Navigator> */}
      <Tab.Navigator>
        <Tab.Screen name="Home" component={Home}  options={{headerShown: false}}/>
        <Tab.Screen name="Profil" component={Profil}  options={{headerShown: false}}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default Tabs;
