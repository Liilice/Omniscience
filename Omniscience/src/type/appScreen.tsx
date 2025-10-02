import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Roadmap: undefined;
  Profil: undefined;
  Tabs: {screen?: keyof TabParamList};
  Auth: {screen?: keyof TabParamList; item?: string};
  Course: {courseId: number};
  Tree: undefined;
};

export type TabParamList = {
  Home: undefined;
  Roadmap: undefined;
  Profil: undefined;
  Tree: undefined;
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
