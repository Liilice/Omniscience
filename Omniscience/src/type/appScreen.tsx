import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Roadmap: undefined;
  Profil: undefined;
  Tabs: undefined;
  Auth: undefined;
  Course: undefined;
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
