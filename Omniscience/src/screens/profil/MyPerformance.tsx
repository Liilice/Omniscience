import {Text} from '@react-navigation/elements';
import {TouchableOpacity, View} from 'react-native';
import AppBackground from '../../components/AppBackground';
import {SafeAreaView} from 'react-native-safe-area-context';
import styles from './styles/History.style';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {RootStackParamList} from '../../type/AppScreen';
import {useContext, useEffect} from 'react';
import {AuthContext} from '../../../App';
import { FetchUtils } from '../../constants/fetchUtils';
import { getApiPath } from '../../constants/apiConstant';

const MyPerformance = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const {userToken} = useContext(AuthContext);

  useEffect(() => {
    if (!userToken) return;

    const fetchData = async () => {
      const data = await FetchUtils({
        url: `${getApiPath().urlNest}/performance/userPerfomances`,
        method: `GET`,
        bearer: userToken,
      });
      console.log("data", data)
    };

    fetchData();
  }, []);

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.screenTitle}>Performance</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 28, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </AppBackground>
  );
};

export default MyPerformance;
