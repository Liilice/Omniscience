import {
  View,
  TextInput,
  ScrollView,
  ActivityIndicator,
  Keyboard,
  TouchableOpacity,
  FlatList,
  Text,
  ListRenderItem,
  Dimensions,
  Platform,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CourseIntroCard from '../../components/cards/home/CourseIntroCard';
import LoupeSvg from '../../assets/images/home/loupe.svg';
import styles from './styles/index.style';
import {useEffect, useRef, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';
import {useApi} from '../../hooks/isConnect';
import NetworkDown from '../../components/networkDown';
import {getApiPath} from '../../constants/apiConstant';
import {Topic} from '../../interface/topic.interface';
import {Colors} from '../../constants/constant';
import SeeCourseSvg from '../../assets/images/share/seeCourse.svg';
import {useNavigation} from '@react-navigation/native';
import {RootStackParamList} from '../../type/AppScreen';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import AppBackground from '../../components/AppBackground';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';

const width = Dimensions.get('window').width;

const Index = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [topics, setTopics] = useState<{
    status: 'loading' | 'error' | 'success';
    data?: Topic[];
  }>({status: 'loading'});
  const [search, setSearch] = useState<string>('');
  const {isConnectNeoApi, isConnectNestApi} = useApi();
  const [filterData, setFilterData] = useState<Topic[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [errorFilter, setErrorFilter] = useState<boolean>(false);
  const tabBarHeight = useBottomTabBarHeight();

  useEffect(() => {
    const fetchData = async () => {
      const pingNest = await isConnectNestApi();
      const pingNeo = await isConnectNeoApi();

      if (!pingNest.ok || !pingNeo.ok) {
        setTopics({status: 'error'});
        return;
      }

      const response = await FetchUtils({
        url: `${getApiPath().urlNeo}/domains`,
      });
      if (response.status === 'ok') {
        const data = response.results;
        setTopics({status: 'success', data});
      } else {
        setTopics({status: 'error'});
      }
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

  const onChangeSearch = (text: string) => {
    setSearch(text);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }

    if (!text.trim()) {
      setFilterData([]);
      return;
    }

    debounceRef.current = setTimeout(() => {
      runSearch(text);
      debounceRef.current = null;
    }, 2000);
  };

  const runSearch = async (q: string) => {
    setErrorFilter(false);
    try {
      const res = await FetchUtils({
        url: `${getApiPath().urlNeo}/search?keyword=${encodeURIComponent(q)}`,
      });
      if (res.status === 'ok' && res.results.length > 0) {
        setTopics({status: 'success', data: res.results});
        setFilterData(res.results);
      } else {
        setErrorFilter(true);
      }
    } catch (e) {
      setFilterData([]);
      setErrorFilter(true);
    }
  };

  const onSubmit = async () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    if (search.trim()) await runSearch(search);

    Keyboard.dismiss();
    setFilterData([]);
  };

  const renderItem: ListRenderItem<Topic> = ({item}) => {
    return (
      <View style={styles.renderItemView}>
        <TouchableOpacity style={{flex: 1, paddingRight: 12}}>
          <Text numberOfLines={1} style={styles.renderItemText}>
            {item.title}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            navigation.navigate('Course', {courseId: item.id});
          }}>
          <SeeCourseSvg />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <AppBackground>
      <SafeAreaView
        style={{
          marginBottom:
            Platform.OS === 'android' ? tabBarHeight + 50 : tabBarHeight,
        }}>
        <View style={{position: 'relative'}}>
          <View style={styles.searchContainer}>
            <TouchableOpacity onPress={() => onSubmit()}>
              <LoupeSvg />
            </TouchableOpacity>
            <TextInput
              placeholder="Search a topic..."
              placeholderTextColor="#B8A4BB"
              style={styles.searchInput}
              value={search}
              onChangeText={onChangeSearch}
              returnKeyType="search"
              onSubmitEditing={onSubmit}
              accessibilityLabel="Search a topic..."
            />

            {search?.length > 0 && (
              <TouchableOpacity
                onPress={() => {
                  onChangeSearch('');
                  setErrorFilter(false);
                }}
                style={{
                  paddingHorizontal: 10,
                }}>
                <Text style={{fontSize: 14}}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
          <View
            style={{
              marginHorizontal: 20,
              position: 'absolute',
              top: 65,
              backgroundColor: Colors.Neutral_light_gray,
              zIndex: 1000,
              width: width - 40,
            }}>
            {filterData && filterData.length > 0 ? (
              <FlatList<Topic>
                data={filterData}
                keyExtractor={item => item.id}
                renderItem={renderItem}
              />
            ) : (
              errorFilter && (
                <Text
                  style={{
                    padding: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  No courses found at the moment.
                </Text>
              )
            )}
          </View>
        </View>
        <ScrollView>
          {topics.data &&
            topics.data.length > 0 &&
            topics.data.map((topic: Topic) => (
              <CourseIntroCard topic={topic} key={topic.id} />
            ))}
        </ScrollView>
      </SafeAreaView>
    </AppBackground>
  );
};

export default Index;