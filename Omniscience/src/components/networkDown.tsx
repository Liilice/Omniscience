import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {Colors, Typo, TypoSize} from '../constants/constant';

const NetworkDown = () => {
  return (
    <SafeAreaView style={style.container}>
      <Text style={style.text}>
        We’re currently facing a temporary issue with our servers, and our team
        is doing its best to restore access as soon as possible.{'\n'}
        {'\n'} Before retrying, please ensure you have an active internet
        connection.
      </Text>
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
    marginHorizontal: 40,
  },
  text: {
    fontFamily: Typo.IBMPlexMono_Regular,
    lineHeight: 40,
    fontSize: TypoSize.Header_xxs,
    textAlign: 'center',
  },
});

export default NetworkDown;
