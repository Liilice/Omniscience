import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Colors, Typo, TypoSize} from '../constants/constant';
import {useNavigation} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';
import {ProfilStackParamList} from '../type/ProfilScreen';

const NetworkDown = () => {
  const navigation = useNavigation<StackNavigationProp<ProfilStackParamList>>();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>
        We’re currently experiencing a temporary issue with our servers, and our
        team is working hard to restore access as soon as possible.{'\n'}
        {'\n'}Before retrying, please make sure you have an active internet
        connection.
      </Text>

      <Text style={styles.info}>
        Tap the button below to open your downloaded courses.
      </Text>

      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={() =>
          navigation.navigate(
            'Tabs' as any,
            {
              screen: 'Profil',
              params: {screen: 'Download'},
            } as any,
          )
        }>
        <Text style={styles.buttonText}>Open Downloads</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    marginHorizontal: 40,
  },
  text: {
    fontFamily: Typo.IBMPlexMono_Regular,
    lineHeight: 32,
    fontSize: TypoSize.Header_xxs,
    textAlign: 'center',
  },
  info: {
    marginTop: 20,
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Header_xxs,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 20,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Header_xxs,
    textAlign: 'center',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
  },
});

export default NetworkDown;
