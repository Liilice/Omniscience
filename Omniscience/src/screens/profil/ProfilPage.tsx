import {ScrollView} from 'react-native';
import ProfilCard from '../../components/cards/profils/Profil';
import Settings from '../../components/cards/profils/Settings';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfilPage = () => {
  return (
    <SafeAreaView edges={['top']}>
      <ScrollView>
        <ProfilCard />
        <Settings />
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfilPage;
