import {Text, View} from 'react-native';
import X from '../../assets/images/share/x.svg';
import {useNavigation, useRoute} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';

const Course = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {courseId} = route.params as {courseId: number};
  const [courseData, setCourseData] = useState();

  useEffect(() => {
    console.log('courseId', courseId);
    const fetchData = () => {};

    fetchData();
  }, []);

  return (
    <SafeAreaView>
      <View>
        <X
          onPress={() => {
            navigation.goBack();
          }}
        />
        <Text>COURSE SCREEN</Text>
      </View>
    </SafeAreaView>
  );
};

export default Course;
