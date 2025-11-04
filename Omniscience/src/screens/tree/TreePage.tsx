import {Text, View, Dimensions, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation, useRoute} from '@react-navigation/native';
import styles from '../home/styles/index.style';
import GoBack from '../../components/goBack';
import TopicCard from './TopicCard';
import {Typo} from '../../constants/constant';
import {useEffect, useState} from 'react';
import {useApi} from '../../hooks/isConnect';
import {Topic} from '../../interface/topic.interface';
import {FetchUtils} from '../../constants/fetchUtils';
import {getApiPath} from '../../constants/apiConstant';
import AppBackground from '../../components/AppBackground';

const SimilarDomaine = {
  id: 1,
  title: 'Understanding the Pythagorean Theorem',
  summary:
    "This course provides a comprehensive, engaging journey into the Pythagorean Theorem. Beginning with the foundational geometry needed to understand triangles, it delves into the theorem's historical origins, formal statements, and multifaceted proofs. Through varied real-world applications, learners see the theorem's enduring relevance, while extensions and problem-solving chapters deepen mathematical reasoning. By the end, students are equipped not only to use the Pythagorean Theorem fluently,  ",
};

const SimilarSubDomaine = {
  id: 2,
  title: 'Introduction to China: History, Culture, and Modern Society',
  summary:
    'This course offers a sweeping introduction to China, exploring its rich geographical diversity, ancient origins, and evolution through millennia of dynasties to its position as a modern global powerhouse. Students will gain deep insights into the forces that shaped Chinese civilization—such as family structure, philosophy, technological contributions, and influential literature and arts—while understanding the dramatic events of the 19th and 20th centuries that spurred revolution, reform, and a ',
};

const SimilarTopic = {
  id: 3,
  title: 'Understanding the Pythagorean Theorem',
  summary:
    "This course provides a comprehensive, engaging journey into the Pythagorean Theorem. Beginning with the foundational geometry needed to understand triangles, it delves into the theorem's historical origins, formal statements, and multifaceted proofs. Through varied real-world applications, learners see the theorem's enduring relevance, while extensions and problem-solving chapters deepen mathematical reasoning. By the end, students are equipped not only to use the Pythagorean Theorem fluently,  ",
};

const Tree = () => {
  const {isConnectNeoApi, isConnectNestApi} = useApi();
  const navigation = useNavigation();
  const route = useRoute();
  const {topicId} = route.params as {topicId: string};
  const SCREEN_WIDTH = Dimensions.get('window').width;
  const [topics, setTopics] = useState<{
    status: 'loading' | 'error' | 'success';
    data?: Topic[];
  }>({status: 'loading'});

  useEffect(() => {
    console.log('topicId', topicId);
    const fetchData = async () => {
      const pingNest = await isConnectNestApi();
      const pingNeo = await isConnectNeoApi();

      if (!pingNest.ok || !pingNeo.ok) {
        setTopics({status: 'error'});
        return;
      }

      const response = await FetchUtils({
        url: `${getApiPath().urlNeo}/breadcrumbs?id=${topicId}`,
      });
      console.log('response', response);

      if (response.status === 'ok') {
        // const data = response.results;
        setTopics({status: 'success'});
      } else {
        setTopics({status: 'error'});
      }
    };

    fetchData();
  }, []);

  return (
    <AppBackground>
      <SafeAreaView>
        <GoBack screen={'home'} />
        <ScrollView>
          <View>
            <Text style={{marginLeft: 20, fontFamily: Typo.Michroma_Regular}}>
              Domaine
            </Text>
            <TopicCard topic={SimilarDomaine} />
          </View>
          <View>
            <Text style={{marginLeft: 20, fontFamily: Typo.Michroma_Regular}}>
              SubDomaine
            </Text>
            <TopicCard topic={SimilarSubDomaine} />
          </View>
          <View>
            <Text style={{marginLeft: 20, fontFamily: Typo.Michroma_Regular}}>
              Topic
            </Text>
            <TopicCard topic={SimilarTopic} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default Tree;
