import {Button} from '@react-navigation/elements';
import {View, Text} from 'react-native';
import type {HomeScreenProps} from '../type/appScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = ({navigation}: HomeScreenProps) => {
  return (
    <SafeAreaView>
      <View>
        <Text>HomeScreen</Text>
        <Button onPress={() => navigation.navigate('Profil')}>
          Go to Profil Screens
        </Button>
      </View>
    </SafeAreaView>
  );
};

export default Home;
