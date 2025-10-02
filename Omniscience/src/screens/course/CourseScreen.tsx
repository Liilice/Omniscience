import {
  ScrollView,
  Text,
  View,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import X from '../../assets/images/share/x.svg';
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

type Tab = 'Course' | 'Evaluation';

const Course = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {courseId} = route.params as {courseId: number};
  const [courseData, setCourseData] = useState<any>();
  const {userToken} = useContext(AuthContext);
  const [activeTabs, setActiveTabs] = useState<Tab>('Course');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const data = await FetchUtils({
        url: `courses/${courseId}`,
        method: 'GET',
        bearer: userToken,
      });
      if (data) {
        setCourseData(data);
      }
    };

    fetchData();
  }, [isVisible]);

  const component = {
    Course: (
      <DataBlock
        data={courseData?.courseId[0]}
        isVisible={isVisible}
        setIsVisible={setIsVisible}
      />
    ),
    Evaluation: <Evaluation />,
  };

  return (
    <SafeAreaView>
      <View style={styles.tabsContainer}>
        <GoBack
          onPress={() => {
            navigation.goBack();
          }}
          style={styles.close}
        />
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
        <Text
          style={[
            styles.fontMichroma,
            activeTabs === 'Evaluation' && styles.activeTabs,
          ]}
          onPress={() => {
            setActiveTabs('Evaluation');
            setIsVisible(false);
          }}>
          Evaluation
        </Text>
        {activeTabs === 'Course' && (
          <TouchableOpacity
            onPress={() => setIsVisible(prevState => !prevState)}>
            {!isVisible && <Menu />}
          </TouchableOpacity>
        )}
      </View>
      <ScrollView scrollEnabled={isVisible ? false : true}>
        {component[activeTabs]}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Course;
