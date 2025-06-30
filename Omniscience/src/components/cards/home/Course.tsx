import {View, Text, TouchableOpacity} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import ThreeSvg from '../../../assets/images/home/Three.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import UnsaveSvg from '../../../assets/images/home/unsave.svg';
import styles from './styles/course.styles';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../../type/AppScreen';
import {useContext} from 'react';
import {AuthContext} from '../../../../App';

const CourseCard = ({topics}: any) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {userToken} = useContext(AuthContext);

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
            <UnsaveSvg
              onPress={() => {
                if (!userToken) {
                  navigation.navigate('Auth', {
                    screen: 'Roadmap',
                    item: topic.id.toString(),
                  });
                } else {
                  navigation.navigate('Roadmap');
                }
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buttonElement}>
            <SeeCourseSvg
              onPress={() => {
                navigation.navigate('Course');
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
    ))
  );
};

export default CourseCard;
