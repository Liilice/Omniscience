import {Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import GoBack from '../../assets/images/share/goBack.svg';
import {useNavigation, useRoute} from '@react-navigation/native';

const Tree = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView>
      <GoBack
        onPress={() => {
          navigation.goBack();
        }}
      />
      <Text>Tree Screen</Text>
    </SafeAreaView>
  );
};

export default Tree;
