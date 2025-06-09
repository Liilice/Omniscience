
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { RootStackParamList } from '../type/AppScreen';
import Home from './Home';
import Profil from './Profil';
import Roadmap from './Roadmap';


const Tab = createBottomTabNavigator<RootStackParamList>();

const Tabs = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={Home}  options={{headerShown: false}}/>
        <Tab.Screen name="Roadmap" component={Roadmap}  options={{headerShown: false}}/>
        <Tab.Screen name="Profil" component={Profil}  options={{headerShown: false}}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default Tabs;
