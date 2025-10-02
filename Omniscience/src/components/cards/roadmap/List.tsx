import {FlatList, Text, TouchableOpacity, View} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import SixDot from '../../../assets/images/roadmap/six-dot.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import UnSavedSvg from '../../../assets/images/share/save-white.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../../type/AppScreen';
import styles from './style/list.styles';
import {useEffect} from 'react';

const state = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
};

const STATE_LABELS = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
} as const;

type Course = {
  id: number;
  courseId: string;
  courseTitle: string;
  lastUpdated: string;
  percent: number;
  position: number;
  registrationDate: string;
  saved: boolean;
  state: CourseState;
};
type CourseState = keyof typeof STATE_LABELS;

const List = (courses: any) => {
  useEffect(() => {
    console.log(courses.course);
  }, []);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const renderItem = ({item}: any) => {
    return (
      <View style={[styles.flexRow, {width: '100%'}]}>
        <TouchableOpacity>
          <SixDot />
        </TouchableOpacity>
        <View style={[styles.flexRow, styles.listContainer]}>
          <Text style={[styles.fontMichroma, styles.sizeParagraphe_s]}>
            {item.position}
          </Text>
          <Text
            style={[
              styles.courseTitle,
              styles.fontMichroma,
              styles.sizeParagraphe_s,
            ]}>
            {item.courseTitle}
          </Text>
          <Text style={[styles.fontMichroma, {fontSize: 10}]}>
            {/* {STATE_LABELS[item.state]} */}
            {item.state}
          </Text>
          <TouchableOpacity>
            {item.saved ? <SaveSvg /> : <UnSavedSvg />}
          </TouchableOpacity>
          <SeeCourseSvg
            onPress={() => {
              navigation.navigate('Course', {courseId: item.id});
            }}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <AdnSvg style={styles.adnSVG} />
      <Text style={[styles.title, styles.fontMichroma]}>Roadmap List</Text>
      <FlatList
        data={courses.course}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={{maxHeight: 200}}
      />
    </View>
  );
};

export default List;
