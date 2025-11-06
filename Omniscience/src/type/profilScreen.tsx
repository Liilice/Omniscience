import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from './AppScreen';

export type ProfilStackParamList = {
  ProfilPage: undefined;
  MyProfil: undefined;
  MyPerformance: undefined;
  History: undefined;
  Download: undefined;
  TermsOfUse: undefined;
  PrivacyPolicy: undefined;
  Home: undefined;
};

export type ProfilPageScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'ProfilPage'
>;
export type MyProfilScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'MyProfil'
>;
export type MyPerformanceScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'MyPerformance'
>;
export type HistoryScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'History'
>;
export type DownloadScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'Download'
>;
export type TermsOfUseScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'TermsOfUse'
>;
export type PrivacyPolicyScreenProps = NativeStackScreenProps<
  ProfilStackParamList,
  'PrivacyPolicy'
>;
export type HomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Home'
>;

export type ProfilData = {
  createdAt: string;
  email: string;
  firstname: string;
  id: string;
  lastname: string;
  password: string;
  score?: number;
  updatedAt: string;
};

export type ProfilCardProps = {
  profilData: ProfilData | null;
};

export type EditProfilForm = {
  email?: string;
  firstname: string;
  lastname: string;
  password?: string;
};

export type HistoryProps = {
  id: string;
  registrationDate: string;
  scoreObtained: number;
  topicId: string;
  topicTitle: string;
  useer: ProfilData;
  totalScore:number;
};
