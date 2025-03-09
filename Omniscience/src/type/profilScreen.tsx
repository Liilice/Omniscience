import type {NativeStackScreenProps} from '@react-navigation/native-stack';

export type ProfilStackParamList = {
  ProfilPage: undefined;
  MyProfil: undefined;
  MyPerformance: undefined;
  History: undefined;
  Download: undefined;
  TermsOfUse: undefined;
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
