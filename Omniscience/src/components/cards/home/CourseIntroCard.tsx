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
import {useContext, useEffect} from 'react';
import {AuthContext} from '../../../../App';
import {FetchUtils} from '../../../constants/fetchUtils';
import {Topic} from '../../../interface/topic.interface';
import { getApiPath } from '../../../constants/apiConstant';

interface CourseIntroCardProps {
  topic: Topic;
}

const CourseIntroCard = ({topic}: CourseIntroCardProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {userToken} = useContext(AuthContext);

  // useEffect(()=> {
  //   console.log("topic", topic)
  // }, [])

  const saveCourse = async (item: string) => {
    if (userToken) {
      try {
        const bodyData = {
          courseId: item,
          saved: true,
        };
    
        const data = await FetchUtils({
          url: `${getApiPath().urlNest}/courses`,
          method: 'POST',
          bearer: userToken,
          dataObject: bodyData,
        });
        if (data.data) {
          navigation.navigate('Roadmap');
        }
      } catch (e) {
        console.error('erreur', e);
      }
    }
  };

  const truncate = (text: string, maxLength = 350) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;

    const trimmed = text.substring(0, maxLength);
    return trimmed.substring(0, trimmed.lastIndexOf(' ')) + '...';
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <AdnSvg />
        <View style={styles.title}>
          <Text style={styles.titleText}>{topic.title}</Text>
        </View>
      </View>

      <Text style={styles.description}> {truncate(topic.content.summary)}</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.buttonElement}
          onPress={() => {
            navigation.navigate('Tree', {topicId: topic.id});
          }}>
          <ThreeSvg />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonElement}
          onPress={() => {
            if (!userToken) {
              navigation.navigate('Auth', {
                screen: 'Roadmap',
                item: topic.id,
              });
            } else {
              saveCourse(topic.id);
            }
          }}>
          <UnsaveSvg />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonElement}
          onPress={() => {
            navigation.navigate('Course', {courseId: topic.id});
          }}>
          <SeeCourseSvg />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CourseIntroCard;
