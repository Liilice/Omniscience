import {FlatList, Text, Touchable, TouchableOpacity, View} from 'react-native';
import AdnSvg from '../../../assets/images/share/adn48.svg';
import SixDot from '../../../assets/images/roadmap/six-dot.svg';
import SaveSvg from '../../../assets/images/share/save.svg';
import SeeCourseSvg from '../../../assets/images/share/seeCourse.svg';

import styles from './style/list.styles';
import {useEffect} from 'react';

const state = {
  IN_PROGRESS: 'In progress',
  COMPLETED: 'Completed',
  TO_DO: 'To do',
};
const List = (courses: any) => {
  useEffect(() => {
    console.log('course', courses);
  }, []);

  const renderItem = ({item}: any) => {
    return (
      <View style={[styles.flexRow, {width: '100%'}]}>
        <TouchableOpacity>
          <SixDot />
        </TouchableOpacity>
        <View style={[styles.flexRow, styles.listContainer]}>
          <Text style={[styles.fontMichroma]}>{item.position}</Text>
          <Text style={[styles.courseTitle, styles.fontMichroma]}>
            {item.courseTitle}
          </Text>
          <Text style={[styles.fontMichroma, {fontSize: 12}]}>
            {item.state}
          </Text>
          <SaveSvg />
          <SeeCourseSvg />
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
