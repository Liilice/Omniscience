import {
  Text,
  View,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import Menu from '../../assets/images/share/menu.svg';
import GoBack from '../../assets/images/share/goBack.svg';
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
      <SafeAreaView>
        <View style={styles.tabsContainer}>
          <GoBack
            onPress={() => {
              navigation.goBack();
            }}
            style={styles.close}
          />
          {!offline && (
            <TouchableOpacity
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
              }}
              style={{paddingHorizontal: 12, paddingVertical: 6}}>
              <Text style={[styles.fontMichroma]}>Download</Text>
            </TouchableOpacity>
          )}
          <Text
            style={[
              styles.fontMichroma,
              activeTabs === 'Course' && styles.activeTabs,
            ]}
            onPress={() => {
              setActiveTabs('Course');
            }}>
            Course
          </Text>

          {!offline && (
            <Text
              style={[
                styles.fontMichroma,
                activeTabs === 'Evaluation' && styles.activeTabs,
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

          {activeTabs === 'Course' && (
            <TouchableOpacity
              onPress={() => setIsVisible(prevState => !prevState)}>
              {!isVisible && <Menu />}
            </TouchableOpacity>
          )}
        </View>
        {component[activeTabs]}
      </SafeAreaView>
    </AppBackground>
  );
};

export default Course;
