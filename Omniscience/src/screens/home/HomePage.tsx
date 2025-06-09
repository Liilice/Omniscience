import {View, TextInput, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import CourseCard from '../../components/cards/home/Course';
import LoupeSvg from '../../assets/images/home/loupe.svg';
import styles from './styles/index.style';

const Index = () => {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <View style={styles.searchContainer}>
            <TextInput placeholder="Placeholder" style={styles.searchInput} />
            <LoupeSvg />
          </View>
          <CourseCard />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;
