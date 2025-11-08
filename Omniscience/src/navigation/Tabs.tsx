import React, {useContext} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import type {RootStackParamList, TabParamList} from '../type/AppScreen';
import Home from './Home';
import Profil from './Profil';
import Roadmap from './Roadmap';
import {AuthContext} from '../../App';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import HomeSVG from '../assets/images/tabs/home.svg';
import HomeFocusSVG from '../assets/images/tabs/homeFocus.svg';
import ProfilSVG from '../assets/images/tabs/profil.svg';
import ProfilFocusSVG from '../assets/images/tabs/profilFocus.svg';
import RoadmapSVG from '../assets/images/tabs/roadmap.svg';
import RoadmapFocusSVG from '../assets/images/tabs/roadmapFocus.svg';
import {Colors} from '../constants/constant';
import {FetchUtils} from '../constants/fetchUtils';
import {getApiPath} from '../constants/apiConstant';

const Tab = createBottomTabNavigator<TabParamList>();

const Tabs = () => {
  const {userToken, signOut} = useContext(AuthContext);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const protect = (screen: keyof TabParamList) => ({
    tabPress: async (e: any) => {
      if (!userToken) {
        e.preventDefault();
        navigation.navigate('Auth', {screen: screen});
      }

      const response = await FetchUtils({
        url: `${getApiPath().urlNest}/users/ownData`,
        method: 'GET',
        bearer: userToken,
      });

      if (response.statusCode === 401) {
        signOut();
        navigation.navigate('Auth', {screen: screen});
      }
    },
  });

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: Colors.Neutral_white,
          height: 70,
        },
        tabBarIconStyle: {
          marginTop: 15,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({focused}) => (focused ? <HomeFocusSVG /> : <HomeSVG />),
        }}
      />
      <Tab.Screen
        name="Roadmap"
        component={Roadmap}
        listeners={protect('Roadmap')}
        options={{
          tabBarIcon: ({focused}) =>
            focused ? <RoadmapFocusSVG /> : <RoadmapSVG />,
        }}
      />
      <Tab.Screen
        name="Profil"
        component={Profil}
        listeners={protect('Profil')}
        options={{
          tabBarIcon: ({focused}) =>
            focused ? <ProfilFocusSVG /> : <ProfilSVG />,
        }}
      />
    </Tab.Navigator>
  );
};

export default Tabs;
