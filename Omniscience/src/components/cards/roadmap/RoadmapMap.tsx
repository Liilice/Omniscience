import {Text, View} from 'react-native';
import styles from './style/roadmapMap.styles';
import RoadmapCard from './RoadmapCard';
import {useEffect, useState} from 'react';

const RoadmapMap = (courses: any) => {
  const [courseTotal, setCourseTotal] = useState(0);

  useEffect(() => {
    if (courses.course) {
      setCourseTotal(courses.course.length);
    }
  }, [courses.course]);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, styles.fontMichroma]}>Roadmap</Text>
      {courses.course.map((item: any) => {
        return <RoadmapCard course={item} total={courseTotal} />;
      })}
    </View>
  );
};

export default RoadmapMap;
