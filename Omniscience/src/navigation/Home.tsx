import {Button} from '@react-navigation/elements';
import {View, Text} from 'react-native';
import type { HomeScreenProps } from '../type/appScreen';

const Home= ({navigation}:HomeScreenProps) => {
  return (
    <View>
      <Text>HomeScreen</Text>
      <Button onPress={() => navigation.navigate('Profil')} >
        Go to Profil Screens
      </Button>
    </View>
  );
};

export default Home;
