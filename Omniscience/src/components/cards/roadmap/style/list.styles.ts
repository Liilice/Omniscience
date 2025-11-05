import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../../constants/constant';

const styles = StyleSheet.create({
  flexRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  container: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    position: 'relative',
  },
  adnSVG: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 10,
  },
  title: {
    textAlign: 'center',
    marginBottom: 15,
    fontSize: TypoSize.Header_s,
  },
  listContainer: {
    // borderRadius: 15,
    flex: 1,
    backgroundColor: Colors.Neutral_light_gray,
    justifyContent: 'space-between',
    marginLeft: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  courseTitle: {
    width: '50%',
    textAlign: 'center',
  },
  sizeParagraphe_s: {
    fontSize: TypoSize.Paragraphe_s,
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
});

export default styles;
