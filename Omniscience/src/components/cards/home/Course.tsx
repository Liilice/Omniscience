import {View, Text, TouchableOpacity} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import ThreeSvg from '../../../assets/images/home/Three.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import UnsaveSvg from '../../../assets/images/home/unsave.svg';
import styles from './styles/course.styles';

const CourseCard = ({topics}: any) => {
  return (
    topics &&
    topics.map((topic: any) => (
      <View style={styles.container} key={`course-${topic.id}`}>
        <View style={styles.titleContainer}>
          <AdnSvg />
          <View style={styles.title}>
            <Text style={styles.titleText}>{topic.title}</Text>
          </View>
        </View>

        <Text style={styles.description}>{topic.summary}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.buttonElement}>
            <ThreeSvg />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonElement}>
            <UnsaveSvg />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonElement}
            onPress={() => {
              console.log('You tapped the button!');
            }}>
            <SeeCourseSvg />
          </TouchableOpacity>
        </View>
      </View>
    ))
  );
};

export default CourseCard;
