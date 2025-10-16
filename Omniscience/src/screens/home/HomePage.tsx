import {View, TextInput, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CourseIntroCard from '../../components/cards/home/CourseIntroCard';
import LoupeSvg from '../../assets/images/home/loupe.svg';
import styles from './styles/index.style';
import {useEffect, useState} from 'react';
import {FetchUtils} from '../../constants/fetchUtils';

const Index = () => {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await FetchUtils({url: 'neos4j/topics'});
      setTopics(data);
    };

    fetchData();
  }, []);

  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <View style={styles.searchContainer}>
            <TextInput placeholder="Placeholder" style={styles.searchInput} />
            <LoupeSvg />
          </View>
          <CourseIntroCard topics={topics} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;
