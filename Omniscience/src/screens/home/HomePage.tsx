import {View, TextInput, ScrollView, ActivityIndicator} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CourseIntroCard from '../../components/cards/home/CourseIntroCard';
import LoupeSvg from '../../assets/images/home/loupe.svg';
import styles from './styles/index.style';
import {useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';
import {useApi} from '../../hooks/isConnect';
import NetworkDown from '../../components/networkDown';

const Index = () => {
  const [topics, setTopics] = useState<{
    status: 'loading' | 'error' | 'success';
    data?: any[];
  }>({status: 'loading'});

  const {isConnectNeoApi, isConnectNestApi} = useApi();

  useEffect(() => {
    const fetchData = async () => {
      const pingNest = await isConnectNestApi();
      const pingNeo = await isConnectNeoApi();

      if (!pingNest.ok || !pingNeo.ok) {
        setTopics({status: 'error'});
        return;
      }

      const data = await FetchUtils({url: 'neos4j/topics'});
      setTopics({status: 'success', data});
    };

    fetchData();
  }, []);

  if (topics.status === 'loading') {
    return (
      <SafeAreaView
        style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (topics.status === 'error') {
    return <NetworkDown />;
  }

  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Search a topic..."
              style={styles.searchInput}
            />
            <LoupeSvg />
          </View>
          <CourseIntroCard topics={topics.data ?? []} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;
