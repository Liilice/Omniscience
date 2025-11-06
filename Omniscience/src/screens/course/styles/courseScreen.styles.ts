import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';

const styles = StyleSheet.create({
  close: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 1000,
  },
  container: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabsContainer: {
    display: 'flex',
    flexDirection: 'row',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    overflow: 'hidden',
  },
  tabText: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_l,
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  contenteView: {
    backgroundColor: Colors.Neutral_light_gray,
    borderRadius: 10,
  },
  downloadContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  download: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: Colors.Neutral_white,
    width: '50%',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 10,
    borderRadius: 10,
  }
});

export default styles;
