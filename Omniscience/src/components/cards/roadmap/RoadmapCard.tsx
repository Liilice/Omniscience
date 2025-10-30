import {useEffect} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import styles from './style/roadmapCard.styles';
import SaveSvg from '../../../assets/images/share/save.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import {Typo, TypoSize} from '../../../constants/constant';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../../type/AppScreen';
import type {Course} from '../../../type/CourseScreen';

type props = {
  course: Course;
  total: number;
};

const STATE_LABELS = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
};

const RoadmapCard = ({course, total}: props) => {
  useEffect(() => {
    console.log('RoadmapCard', course);
  }, []);
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <View
      style={[
        styles.container,
        course.position % 2 != 0 ? styles.left : styles.right,
      ]}
      key={course.courseTitle}>
      <TouchableOpacity style={styles.saveSvg}>
        {course.saved ? <SaveSvg /> : <SaveSvg />}
      </TouchableOpacity>
      <Text style={[styles.fontMichroma, styles.courseTitle]}>
        {course.courseTitle}
      </Text>
      <Text style={[styles.fontMichroma, {fontSize: TypoSize.Paragraphe_m}]}>
        {STATE_LABELS[course.state]}
      </Text>
      <Text style={styles.percentText}>{course.percent * 100} %</Text>
      <View style={[styles.barView]}>
        <View
          style={[styles.progressBar, {width: `${course.percent * 100}%`}]}
        />
      </View>
      <View style={[styles.positionBlock]}>
        <Text style={{fontFamily: Typo.IBMPlexMono_Regular, fontWeight: '700'}}>
          {course.position}
        </Text>
        <SeeCourseSvg
          onPress={() => {
            navigation.navigate('Course', {courseId: +course.courseId});
          }}
        />
      </View>
      <View
        style={[
          course.position != total
            ? course.position % 2 != 0
              ? [styles.diagonalleft, styles.diagonal]
              : [styles.diagonalright, styles.diagonal]
            : '',
        ]}
      />
    </View>
  );
};

export default RoadmapCard;
