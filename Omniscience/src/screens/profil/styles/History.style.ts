import {StyleSheet, Dimensions, Platform} from 'react-native';
import {Typo, TypoSize, Colors} from '../../../constants/constant';

const height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  screenTitle: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Header_m,
    color: 'white',
    textAlign: 'center',
  },
  goBackStyle: {
    position: 'absolute',
    left: 15,
    top: '50%',
    transform: [{translateY: -24}],
    paddingVertical: 12,
    paddingHorizontal: 4,
    zIndex: 2,
  },
  flatlistContainer: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    marginHorizontal: 20,
    maxHeight: Platform.OS ==="android" ? height - 150 :height - 200
  },
  renderItemContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: 20,
    paddingRight: 10,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.Neutral_light_gray,
    borderStyle: 'solid',
  },
  renderText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    flex: 1,
    paddingRight: 20,
    fontSize: 14,
  },
  renderScore: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: 14,
    paddingRight: 20,
  },
  fontIBMPlexMono_Regular: {
    fontFamily: Typo.IBMPlexMono_Regular,
  },
});

export default styles;
