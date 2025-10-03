import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
  ListRenderItem,
} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import SixDot from '../../../assets/images/roadmap/six-dot.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import UnSavedSvg from '../../../assets/images/share/save-white.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';
import {useNavigation} from '@react-navigation/native';
import type {NativeStackNavigationProp} from '@react-navigation/native-stack';
import type {RootStackParamList} from '../../../type/AppScreen';
import styles from './style/list.styles';
import type {Course, CourseState} from '../../../type/CourseScreen';
import {FetchUtils} from '../../../constants/fetchUtils';
import {AuthContext} from '../../../../App';
import {useContext} from 'react';

const STATE_LABELS = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
};

type Props = {
  course: Course[];
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
};

const List = ({course, setRefresh}: Props) => {
  const {userToken} = useContext(AuthContext);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const unSaved = async (item: Course) => {
    console.log('item unSaved', item);
    const bodyData = {
      courseId: item.id,
      saved: false,
    };
    const data = await FetchUtils({
      url: `courses/${item.id}`,
      method: 'PATCH',
      bearer: userToken,
      dataObject: bodyData
    });
    console.log('PATCH', data);
  };

  const deleted = async (item: Course) => {
    console.log('deleted unSaved', item);
    const data = await FetchUtils({
      url: `courses/${item.id}`,
      method: 'DELETE',
      bearer: userToken,
    });
    console.log('delete', data);
  };

  const renderItem: ListRenderItem<Course> = ({item}) => {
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
            {STATE_LABELS[item.state]}
          </Text>

          {item.saved ? (
            <TouchableOpacity onPress={() => unSaved(item)}>
              <SaveSvg />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={() => deleted(item)}>
              <UnSavedSvg />
            </TouchableOpacity>
          )}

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

      <FlatList<Course>
        data={course}
        renderItem={renderItem}
        keyExtractor={item => String(item.id)}
        style={{maxHeight: 200}}
      />
    </View>
  );
};

export default List;
