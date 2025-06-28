import {View, TextInput, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CourseCard from '../../components/cards/home/Course';
import LoupeSvg from '../../assets/images/home/loupe.svg';
import styles from './styles/index.style';
import {useEffect, useState} from 'react';
import {API_URL} from '@env';
import {FetchUtils} from '../../constants/fetchUtils';

const Index = () => {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await FetchUtils({url: 'neos4j/topics'});
      setTopics(data);
    };

    fetchData();
  }, [topics]);

  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <View style={styles.searchContainer}>
            <TextInput placeholder="Placeholder" style={styles.searchInput} />
            <LoupeSvg />
          </View>
          <CourseCard topics={topics}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;
