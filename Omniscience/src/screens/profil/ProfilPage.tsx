import {Text} from '@react-navigation/elements';
import {View} from 'react-native';
import type {ProfilPageScreenProps} from '../../type/profilScreen';
import ProfilCard from '../../components/cards/ProfilCard';

const ProfilPage = ({navigation}: ProfilPageScreenProps) => {
  return (
    <View>
      <Text>ProfilPage</Text>
      <ProfilCard/>
    </View>
  );
};

export default ProfilPage;
