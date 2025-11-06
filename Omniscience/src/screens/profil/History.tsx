import {Text} from '@react-navigation/elements';
import {FlatList, ScrollView, TouchableOpacity, View} from 'react-native';
import AppBackground from '../../components/AppBackground';
import {getApiPath} from '../../constants/apiConstant';
import {useContext, useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Colors, Typo, TypoSize} from '../../constants/constant';
import {HistoryProps, ProfilStackParamList} from '../../type/ProfilScreen';
import styles from './styles/History.style';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import SeeCourseSVG from '../../assets/images/share/seeCourse.svg';
import {RootStackParamList} from '../../type/AppScreen';

const History = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [histories, setHystories] = useState<any[]>([]);
  const {userToken} = useContext(AuthContext);

  useEffect(() => {
    if (!userToken) return;

    const fetchData = async () => {
      const data = await FetchUtils({
        url: `${getApiPath().urlNest}/history/userHistories`,
        method: `GET`,
        bearer: userToken,
      });
      if (data && data.length > 0) {
        setHystories(data);
      }
    };

    fetchData();
  }, []);

  const renderItem = (item: HistoryProps) => {
    return (
      <View style={styles.renderItemContainer}>
        <Text numberOfLines={1} style={styles.renderText}>
          {item.topicTitle}
        </Text>
        <Text style={styles.renderScore}>
          {item.scoreObtained}/ {item.totalScore}
          {/* {Math.round(item.scoreObtained / 10)}/10 */}
        </Text>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('Course', {courseId: item.topicId})
          }>
          <SeeCourseSVG />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <AppBackground>
      <SafeAreaView edges={['top']}>
        <View style={{marginBottom: 15}}>
          <Text style={styles.screenTitle}>History</Text>
          <TouchableOpacity
            style={styles.goBackStyle}
            onPress={() => navigation.navigate('ProfilPage' as any)}>
            <Text style={{fontSize: 28, color: 'white'}}>{'‹'}</Text>
          </TouchableOpacity>
        </View>
        {histories && histories.length > 0 && (
          <FlatList<HistoryProps>
            data={histories}
            renderItem={({item}) => renderItem(item)}
            keyExtractor={item => String(item.id)}
            style={styles.flatlistContainer}
          />
        )}
      </SafeAreaView>
    </AppBackground>
  );
};

export default History;
