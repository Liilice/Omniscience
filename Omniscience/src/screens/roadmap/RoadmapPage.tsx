import {SafeAreaView} from 'react-native-safe-area-context';
import {Text, View, ScrollView} from 'react-native';
import {useContext, useEffect, useState} from 'react';
import {AuthContext} from '../../../App';
import {FetchUtils} from '../../constants/fetchUtils';
import List from '../../components/cards/roadmap/List';
import RoadmapMap from '../../components/cards/roadmap/RoadmapMap';
import type {Course} from '../../type/CourseScreen';

const RoadmapPage = () => {
  const {userToken} = useContext(AuthContext);
  const [topicsList, setTopicsList] = useState<Course[]>([]);
  const [refresh, setRefresh] = useState<boolean>(false);

  useEffect(() => {
    const getUserTopics = async () => {
      const data = await FetchUtils({
        url: 'users/courses',
        method: 'GET',
        bearer: userToken,
      });
      if (data) {
        setTopicsList(data);
        // setRefresh(false);
      }
    };

    getUserTopics();
  }, []);

  return (
    <SafeAreaView>
      <ScrollView>
        <List course={topicsList} setRefresh={setRefresh} />
        <RoadmapMap course={topicsList} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default RoadmapPage;
