import {Touchable, TouchableOpacity, View} from 'react-native';
import ArrowSvg from '../assets/images/profil/arrow.svg';
import styles from './styles/goBack.style';
import {StackNavigationProp} from '@react-navigation/stack';
import {useNavigation} from '@react-navigation/native';
import {ProfilStackParamList} from '../type/profilScreen';

const GoBack = () => {
  const navigation = useNavigation<StackNavigationProp<ProfilStackParamList>>();

  return (
    <View>
      <TouchableOpacity
        style={styles.rotateArrow}
        onPress={() => navigation.navigate('ProfilPage')}>
        <ArrowSvg />
      </TouchableOpacity>
    </View>
  );
};

export default GoBack;
