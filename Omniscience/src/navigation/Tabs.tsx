import React, {useContext} from 'react';
import {
  BottomTabNavigationProp,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import type {RootStackParamList, TabParamList} from '../type/AppScreen';
import Home from './Home';
import Profil from './Profil';
import Roadmap from './Roadmap';
import {AuthContext} from '../../App';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

const Tab = createBottomTabNavigator<TabParamList>();

const Tabs = () => {
  const {userToken} = useContext(AuthContext);
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const protect = (screen: keyof TabParamList) => ({
    tabPress: (e: any) => {
      console.log("protect", screen);
      if (!userToken) {
        e.preventDefault();
        navigation.navigate('Auth', {screen: screen});
      }
    },
  });

  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={Home} options={{headerShown: false}} />
      <Tab.Screen
        name="Roadmap"
        component={Roadmap}
        listeners={protect('Roadmap')}
        options={{headerShown: false}}
      />
      <Tab.Screen
        name="Profil"
        component={Profil}
        listeners={protect('Profil')}
        options={{headerShown: false}}
      />
    </Tab.Navigator>
  );
};

export default Tabs;
