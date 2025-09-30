import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    marginHorizontal: 20,
    padding: 15,
    position: 'relative',
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  title: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: TypoSize.Header_xxs,
  },
});

export default styles;
