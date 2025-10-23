import {createNativeStackNavigator} from '@react-navigation/native-stack';
import type {ProfilStackParamList} from '../type/ProfilScreen';
import ProfilPage from '../screens/profil/ProfilPage';
import MyProfil from '../screens/profil/EditProfil';
import MyPerformance from '../screens/profil/MyPerformance';
import History from '../screens/profil/History';
import Download from '../screens/profil/Download';
import TermsOfUse from '../screens/profil/TermsOfUse';
import PrivacyPolicy from '../screens/profil/PrivacyPolicy';

const Stack = createNativeStackNavigator<ProfilStackParamList>();

const Profil = () => {
  return (
    <Stack.Navigator initialRouteName="ProfilPage">
      <Stack.Screen
        name="ProfilPage"
        component={ProfilPage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyProfil"
        component={MyProfil}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyPerformance"
        component={MyPerformance}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="History"
        component={History}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Download"
        component={Download}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="TermsOfUse"
        component={TermsOfUse}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicy}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default Profil;
