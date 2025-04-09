import {Text} from '@react-navigation/elements';
import {TextInput, View} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoBack from '../../components/goBack';

const MyProfil = () => {
  return (
    <SafeAreaView edges={['top']}>
      <GoBack/>
      <View>
        <Text>Edit</Text>
        {/* <TextInput placeholder='Firstname'/> */}
      </View>
    </SafeAreaView>
  );
};

export default MyProfil;
