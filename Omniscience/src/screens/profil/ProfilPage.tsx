import {ScrollView} from 'react-native';
import ProfilCard from '../../components/cards/ProfilCard';
import Settings from '../../components/cards/Settings';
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
