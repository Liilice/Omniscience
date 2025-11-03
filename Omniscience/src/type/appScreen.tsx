import { NavigatorScreenParams } from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import { ProfilStackParamList } from './ProfilScreen';

export type RootStackParamList = {
  Home: undefined;
  Roadmap: undefined;
  Profil: undefined;
  Tabs: NavigatorScreenParams<TabParamList>;
  // Auth: {screen?: keyof TabParamList; item?: string};
  Auth:
  | { screen: keyof TabParamList; item?: string }
  | {  target: 'Course'; courseId: string }; 
  ResetPassword: undefined;
  Course: {courseId: string};
  Tree: {topicId: string};
};

export type TabParamList = {
  Home: undefined;
  Roadmap: undefined;
  Profil: NavigatorScreenParams<ProfilStackParamList>;
};

export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export type RoadmapScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Roadmap'
>;

export type ProfilScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Profil'
>;
