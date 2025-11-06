import {StyleSheet, Platform} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../../constants/constant';
import {Dimensions} from 'react-native';

const height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    marginHorizontal: 20,
    padding: 15,
    maxHeight: Platform.OS === "android" ? height - 365: height - 415,
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  title: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: TypoSize.Header_s,
  },
});

export default styles;
