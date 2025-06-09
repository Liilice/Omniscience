import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeStackParamList } from "../type/homeScreen";
import Index from "../screens/home/HomePage";

const Stack = createNativeStackNavigator<HomeStackParamList>()

const Home = () => {
  return (
    <Stack.Navigator initialRouteName="HomePage">
      <Stack.Screen name="HomePage" component={Index} options={{headerShown: false}}/>
    </Stack.Navigator>
  )
}

export default Home;