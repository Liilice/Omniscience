import {Text} from '@react-navigation/elements';
import {View} from 'react-native';
import type {ProfilPageScreenProps} from '../../type/profilScreen';
import ProfilCard from '../../components/cards/ProfilCard';

const ProfilPage = ({navigation}: ProfilPageScreenProps) => {
  return (
    <View>
      <ProfilCard/>
    </View>
  );
};

export default ProfilPage;
