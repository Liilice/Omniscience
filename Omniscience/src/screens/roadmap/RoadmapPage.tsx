import {SafeAreaView} from 'react-native-safe-area-context';
import {ActivityIndicator, ScrollView} from 'react-native';
import {useCallback, useContext, useEffect, useState} from 'react';
import {AuthContext} from '../../../App';
import {FetchUtils} from '../../constants/fetchUtils';
import List from '../../components/cards/roadmap/List';
import RoadmapMap from '../../components/cards/roadmap/RoadmapMap';
import {useFocusEffect} from '@react-navigation/native';
import type {Course} from '../../type/CourseScreen';
import {getApiPath} from '../../constants/apiConstant';
import {useApi} from '../../hooks/isConnect';
import NetworkDown from '../../components/networkDown';
import AppBackground from '../../components/AppBackground';

const RoadmapPage = () => {
  const {userToken, signOut} = useContext(AuthContext);
  const [topics, setTopics] = useState<{
    status: 'loading' | 'error' | 'success';
    data: Course[];
  }>({status: 'loading', data: []});
  const [refresh, setRefresh] = useState<boolean>(false);
  const {isConnectNeoApi, isConnectNestApi} = useApi();

  const getUserTopics = async () => {
    const pingNest = await isConnectNestApi();
    const pingNeo = await isConnectNeoApi();

    if (!pingNest.ok || !pingNeo.ok) {
      setTopics({status: 'error', data: []});
      return;
    }

    const data = await FetchUtils({
      url: `${getApiPath().urlNest}/users/courses`,
      method: 'GET',
      bearer: userToken,
    });
    if (data.statusCode === 401) {
      return signOut();
    }
    if (data) {
      setTopics({status: 'success', data});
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
    <AppBackground>
      <SafeAreaView style={{marginTop: 20}}>
        <List course={topics.data} setRefresh={setRefresh} />
        <RoadmapMap course={topics.data}/>
      </SafeAreaView>
    </AppBackground>
  );
};

export default RoadmapPage;
