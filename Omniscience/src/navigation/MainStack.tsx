import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Tabs from './Tabs';
import Auth from '../screens/auth/AuthScreen';
import Course from '../screens/course/CourseScreen';
import Tree from '../screens/tree/TreePage';
import ResetPassword from '../screens/auth/ResetPassword';
import type {RootStackParamList} from '../type/AppScreen';
import Roadmap from './Roadmap';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Tabs" component={Tabs} />
      <Stack.Screen name="Auth" component={Auth} />
      <Stack.Screen name="ResetPassword" component={ResetPassword} />
      <Stack.Screen name="Course" component={Course} />
      <Stack.Screen name="Tree" component={Tree} />
    </Stack.Navigator>
  );
};

export default MainStack;
