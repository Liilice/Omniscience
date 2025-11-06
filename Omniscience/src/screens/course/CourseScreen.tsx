import {
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Dimensions,
  Platform,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useContext, useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';
import {AuthContext} from '../../../App';
import styles from './styles/courseScreen.styles';
import DataBlock from './Data';
import Evaluation from './Evalutation';
import {saveCourseJson} from '../profil/offline/storage';
import {useApi} from '../../hooks/isConnect';
import NetworkDown from '../../components/networkDown';
import {readCourseJson} from '../profil/offline/storage';
import {getApiPath} from '../../constants/apiConstant';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../type/AppScreen';
import AppBackground from '../../components/AppBackground';
import ArrowLeftSVG from '../../assets/images/share/arrow-left.svg';
import DownloadSVG from '../../assets/images/profil/download.svg';
import MenuSVG from '../../assets/images/share/menuWhite.svg';
import XwhiteSVG from '../../assets/images/share/xwhite.svg';
import {Colors} from '../../constants/constant';

const height = Dimensions.get('window').height;

type RootNav = NativeStackNavigationProp<RootStackParamList>;

type Tab = 'Course' | 'Evaluation';

const Course = () => {
  const navigation = useNavigation<RootNav>();

  const route = useRoute();
  const {courseId} = route.params as {courseId: string};
  const [courseData, setCourseData] = useState<{
    status: 'loading' | 'error' | 'success';
    data?: any;
  }>({status: 'loading'});
  const {userToken} = useContext(AuthContext);
  const [activeTabs, setActiveTabs] = useState<Tab>('Course');
  const [isVisible, setIsVisible] = useState(false);
  const {isConnectNeoApi, isConnectNestApi} = useApi();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const pingNest = await isConnectNestApi();
      const pingNeo = await isConnectNeoApi();
      if (!pingNest.ok || !pingNeo.ok) {
        setOffline(true);
        const saveCourse = await readCourseJson(courseId);

        if (saveCourse) {
          setCourseData({status: 'success', data: saveCourse});
          return;
        }
        setCourseData({status: 'error'});
        return;
      }

      const data = await FetchUtils({
        url: `${getApiPath().urlNeo}/course/${courseId}`,
        method: 'GET',
      });
      if (data) {
        setCourseData({status: 'success', data});
      }
    };

    fetchData();
  }, [isVisible]);

  const component = {
    Course: (
      <DataBlock
        data={courseData.data}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
      />
    ),
    Evaluation: (
      <Evaluation data={courseData.data?.content} topicId={courseId} />
    ),
  };

  if (courseData.status === 'loading') {
    return (
      <SafeAreaView
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (courseData.status === 'error') {
    return <NetworkDown />;
  }

  return (
    <AppBackground>
      <SafeAreaView
        style={{
          margin: 10,
          maxHeight: Platform.OS === 'android' ? height - 100 : height - 75,
        }}>
        {/* <View style={styles.tabsContainer}>
          {activeTabs === 'Course' && (
            <TouchableOpacity
              onPress={() => setIsVisible(prevState => !prevState)}>
              {!isVisible && <Menu />}
            </TouchableOpacity>
          )}
        </View> */}
        <View style={styles.container}>
          <TouchableOpacity
            onPress={() => {
              navigation.goBack();
            }}>
            <ArrowLeftSVG />
          </TouchableOpacity>
          <View style={styles.tabsContainer}>
            <Text
              style={[
                styles.tabText,
                {
                  backgroundColor:
                    activeTabs === 'Course'
                      ? Colors.Neutral_light_gray
                      : Colors.Neutral_white,
                },
              ]}
              onPress={() => {
                setActiveTabs('Course');
              }}>
              Course
            </Text>

            {!offline && (
              <Text
                style={[
                  styles.tabText,
                  {
                    backgroundColor:
                      activeTabs === 'Evaluation'
                        ? Colors.Neutral_light_gray
                        : Colors.Neutral_white,
                  },
                ]}
                onPress={() => {
                  if (!userToken) {
                    navigation.navigate('Auth', {target: 'Course', courseId});
                  } else {
                    setActiveTabs('Evaluation');
                    setIsVisible(false);
                  }
                }}>
                Evaluation
              </Text>
            )}
          </View>

          <TouchableOpacity
            onPress={() => setIsVisible(prevState => !prevState)}>
            {isVisible ? <XwhiteSVG /> : <MenuSVG />}
          </TouchableOpacity>
        </View>
        <View style={styles.contenteView}>{component[activeTabs]}</View>

        {!offline && (
          <View style={styles.downloadContainer}>
            <TouchableOpacity
              style={styles.download}
              onPress={async () => {
                try {
                  if (!courseData.data) {
                    Alert.alert('Download', 'No course found');
                    return;
                  }
                  const entry = await saveCourseJson(
                    courseId,
                    courseData.data,
                    courseData.data.title,
                  );
                  Alert.alert('Done', `« ${entry.title} » id avalable.`);
                } catch (e: any) {
                  Alert.alert(
                    'Erreur',
                    e?.message ?? 'Cannot download this course',
                  );
                }
              }}>
              <DownloadSVG />
              <Text style={styles.fontMichroma}>Download</Text>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </AppBackground>
  );
};

export default Course;
