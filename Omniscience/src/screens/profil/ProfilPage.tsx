import {Text} from '@react-navigation/elements';
import {View} from 'react-native';
import type {ProfilPageScreenProps} from '../../type/profilScreen';
import ProfilCard from '../../components/cards/ProfilCard';
import Settings from '../../components/cards/Settings';

const ProfilPage = ({navigation}: ProfilPageScreenProps) => {
  return (
    <View>
      <ProfilCard/>
      <Settings/>
    </View>
  );
};

export default ProfilPage;
