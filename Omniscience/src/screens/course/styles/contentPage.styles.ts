import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    // top: 0,
    zIndex: 1000,
    left: 0,
    height: 'auto',
    backgroundColor: Colors.Neutral_light_gray,
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  tableContainer: {
    width: '100%',
    fontFamily: Typo.IBMPlexMono_Regular,
    height: 'auto',
    paddingVertical: 10,
    paddingHorizontal: 10,
    
  },
  summary: {
    marginBottom: 10,
    fontSize: TypoSize.Header_xxs
  },
  fontMichroma: {
    fontFamily: Typo.Michroma_Regular,
  },
  fontIBMPlexMono: {
    fontFamily: Typo.IBMPlexMono_Regular,
  },
  mb15: {
    marginBottom: 15
  },
});

export default styles;
