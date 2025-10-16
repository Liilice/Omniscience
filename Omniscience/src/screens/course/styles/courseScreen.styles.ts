import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';

const styles = StyleSheet.create({
  close: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000
  },
  tabsContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: Colors.Neutral_white,
    paddingTop: 20,
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  activeTabs: {
    backgroundColor: Colors.Neutral_light_gray,
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  }
});

export default styles;
