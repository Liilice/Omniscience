import {View, Text, TouchableOpacity} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import ThreeSvg from '../../../assets/images/home/Three.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import UnsaveSvg from '../../../assets/images/home/unsave.svg';
import styles from './styles/course.styles';

const CourseCard = () => {
  const courses = [
    {
      Overview: {
        Title: 'Natural Sciences',
        Description:
          'A comprehensive course introducing Natural Sciences, covering its definition, key principles, history, modern applications, and real-world problem-solving.',
        'Learning Objectives': [
          'Understand the scope, core concepts, and significance of Natural Sciences',
          'Learn key scientific methods',
          'Explore real-world case studies',
          'Evaluate scientific challenges.',
        ],
      },
    },
    {
      Overview: {
        Title: 'Physics',
        Description:
          'A comprehensive course introducing Physics, covering its definition, key principles, history, modern applications, and real-world problem-solving.',
        'Learning Objectives': [
          'Understand the scope, core concepts, and significance of Natural Sciences',
          'Learn key scientific methods',
          'Explore real-world case studies',
          'Evaluate scientific challenges.',
        ],
      },
    },
  ];
  return courses.map((course, index) => {
    return (
      <View style={styles.container} key={`course ${index}`}>
        <View style={styles.titleContainer}>
          <AdnSvg />
          <View style={styles.title}>
            <Text style={styles.titleText}>Natural Sciences</Text>
          </View>
        </View>

        <Text style={styles.description}>
          A comprehensive course introducing Physics, covering its definition,
          key principles, history, modern applications, and real-world
          problem-solving.
        </Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonElement}>
            <ThreeSvg />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonElement}>
            <UnsaveSvg />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonElement}>
            <SeeCourseSvg />
          </TouchableOpacity>
        </View>
      </View>
    );
  });
};

export default CourseCard;
