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
import {FetchUtils} from '../../../constants/fetchUtils';

const CourseCard = ({topics}: any) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const {userToken} = useContext(AuthContext);

  const saveCourse = async (item: string) => {
    console.log('item', item);
    if (userToken) {
      console.log('userToken', userToken);

      try {
        const bodyData = {
          courseId: item,
          saved: true,
        };
        const data = await FetchUtils({
          url: 'courses',
          method: 'POST',
          bearer: userToken,
          dataObject: bodyData,
        });
        if (data.data) {
          console.log('data.data', data.data);

          navigation.navigate('Roadmap');
        }
      } catch (e) {
        console.error('erreur', e);
      }
    }
  };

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
                  saveCourse(topic.id.toString());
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
