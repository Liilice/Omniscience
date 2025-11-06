import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';
import {Dimensions} from 'react-native';

const height = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 1000,
    left: 0,
    maxHeight: height - 125,
    backgroundColor: Colors.Neutral_light_gray,
    paddingVertical: 5,
    paddingHorizontal: 5,
    paddingBottom: 50
  },
  tableContainer: {
    width: '100%',
    fontFamily: Typo.IBMPlexMono_Regular,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  summary: {
    marginBottom: 10,
    fontSize: TypoSize.Header_xxs,
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  fontIBMPlexMono: {
    fontFamily: Typo.IBMPlexMono_Regular,
  },
  mb15: {
    marginBottom: 15,
  },
});

export default styles;
