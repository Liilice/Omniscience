import {useEffect} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import styles from './style/roadmapCard.styles';
import SaveSvg from '../../../assets/images/share/save.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import {Typo, TypoSize} from '../../../constants/constant';

const RoadmapCard = ({course, total}: any) => {
  useEffect(() => {
    console.log('total', total);
    console.log('RoadmapCard', course);
  }, []);
  return (
    <View
      style={[
        styles.container,
        course.position % 2 != 0 ? styles.left : styles.right,
      ]}
      key={course.courseTitle}>
      <TouchableOpacity style={styles.saveSvg}>
        <SaveSvg />
      </TouchableOpacity>
      <Text style={[styles.fontMichroma, styles.courseTitle]}>
        {course.courseTitle}
      </Text>
      <Text style={[styles.fontMichroma, {fontSize: TypoSize.Paragraphe_xxs}]}>
        {course.state}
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
        <SeeCourseSvg />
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
