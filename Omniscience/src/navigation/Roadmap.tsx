import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { RoadmapStackParamList } from '../type/RoadmapScreen';
import RoadmapPage from '../screens/roadmap/RoadmapPage';

const Stack = createNativeStackNavigator<RoadmapStackParamList>();

const Roadmap = () => {
  return (
    <Stack.Navigator initialRouteName="RoadmapPage">
      <Stack.Screen
        name="RoadmapPage"
        component={RoadmapPage}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
};

export default Roadmap;
