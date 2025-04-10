import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type HomeStackParamList = {
  HomePage: undefined;
};

export type HomePageScreenProps = NativeStackScreenProps<
  HomeStackParamList,
  'HomePage'
>;
