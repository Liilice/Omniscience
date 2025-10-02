import {SafeAreaView} from 'react-native-safe-area-context';
import {Text, View, ScrollView} from 'react-native';
import {useContext, useEffect, useState} from 'react';
import {AuthContext} from '../../../App';
import {FetchUtils} from '../../constants/fetchUtils';
import List from '../../components/cards/roadmap/List';
import RoadmapMap from '../../components/cards/roadmap/RoadmapMap';

const RoadmapPage = () => {
  const {userToken} = useContext(AuthContext);
  const [topicsList, setTopicsList] = useState([]);

  useEffect(() => {
    const getUserTopics = async () => {
      const data = await FetchUtils({
        url: 'users/courses',
        method: 'GET',
        bearer: userToken,
      });
      if (data) {
        setTopicsList(data);
      }
    };

    getUserTopics();
  }, [topicsList]);


  return (
    <SafeAreaView>
      <ScrollView>
        <List course={topicsList} setTopicsList={setTopicsList}/>
        <RoadmapMap course={topicsList} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default RoadmapPage;
