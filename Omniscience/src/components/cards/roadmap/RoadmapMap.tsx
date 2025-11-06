import {FlatList, ScrollView, Text, View} from 'react-native';
import styles from './style/roadmapMap.styles';
import RoadmapCard from './RoadmapCard';
import {useEffect, useState} from 'react';
import {Course} from '../../../type/CourseScreen';

type RoadmapMapProps = {
  course: Course[];
};

const RoadmapMap = ({course}: RoadmapMapProps) => {
  const [courseTotal, setCourseTotal] = useState(0);

  useEffect(() => {
    if (course) {
      setCourseTotal(course.length);
    }
  }, [course]);

  return (
    <ScrollView style={[styles.container]}>
      <Text
        style={[
          styles.title,
          styles.fontMichroma,
        ]}>
        Roadmap
      </Text>
      {course.map((item: Course) => {
        return <RoadmapCard course={item} total={courseTotal} key={item.id} />;
      })}
    </ScrollView>
  );
};

export default RoadmapMap;
