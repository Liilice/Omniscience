import {StyleSheet, Dimensions} from 'react-native';
import {Colors, Typo} from '../../../../constants/constant';
const {width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral_light_gray,
    width: '75%',
    paddingHorizontal: 10,
    paddingVertical: 5,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  left: {},
  right: {alignSelf: 'flex-end'},
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  positionBlock: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1000,
  },
  saveSvg: {
    position: 'absolute',
    top: 5,
    right: 5,
  },
  courseTitle: {
    width: '75%',
    textAlign: 'center',
    marginBottom: 10,
  },
  barView: {
    height: 12,
    borderRadius: 5,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.Secondary_light_brand,
    borderStyle: 'solid',
    width: '95%',
    zIndex: 1000,
  },
  progressBar: {
    backgroundColor: Colors.Secondary_light_brand,
    height: '100%',
    borderRadius: 5,
    zIndex: 1000,
  },
  percentText: {
    width: '95%',
    textAlign: 'right',
    marginBottom: 5,
    fontFamily: Typo.IBMPlexMono_Regular,
    color: Colors.Secondary_dark_brand,
  },
  diagonal: {
    width: width / 1.5,
    height: 5,
    backgroundColor: Colors.Neutral_light_gray,
    position: 'absolute',
    bottom: -50,
  },
  diagonalleft: {transform: [{rotate: '30deg'}], left: 0},
  diagonalright: {transform: [{rotate: '-30deg'}], right: 0},
});

export default styles;
