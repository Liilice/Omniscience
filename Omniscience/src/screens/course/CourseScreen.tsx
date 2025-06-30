import {Text, View} from 'react-native';
import X from '../../assets/images/share/x.svg';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';

const Course = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <View>
        <X
          onPress={() => {
            navigation.goBack();
          }}
        />
        <Text>COURSE SCREEN</Text>
      </View>
    </SafeAreaView>
  );
};

export default Course;
