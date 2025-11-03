import {SafeAreaView} from 'react-native-safe-area-context';
import {Text, View, ScrollView} from 'react-native';
import {useCallback, useContext, useEffect, useState} from 'react';
import {AuthContext} from '../../../App';
import {FetchUtils} from '../../constants/fetchUtils';
import List from '../../components/cards/roadmap/List';
import RoadmapMap from '../../components/cards/roadmap/RoadmapMap';
import {useFocusEffect} from '@react-navigation/native';
import type {Course} from '../../type/CourseScreen';
import {getApiPath} from '../../constants/apiConstant';

const RoadmapPage = () => {
  const {userToken} = useContext(AuthContext);
  const [topicsList, setTopicsList] = useState<Course[]>([]);
  const [refresh, setRefresh] = useState<boolean>(false);

  const getUserTopics = async () => {
    const data = await FetchUtils({
      url: `${getApiPath().urlNest}/users/courses`,
      method: 'GET',
      bearer: userToken,
    });
    if (data) {
      setTopicsList(data);
      setRefresh(false);
    }
  };

  useEffect(() => {
    getUserTopics();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getUserTopics();
    }, [refresh]),
  );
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
