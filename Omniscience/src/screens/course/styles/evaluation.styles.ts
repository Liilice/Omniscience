import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    marginBottom: 30,
    marginTop: 15,
  },
  text: {
    fontWeight: 'bold',
    fontFamily: Typo.Michroma_Regular,
  },
  sizeM: {
    fontSize: TypoSize.Paragraphe_m,
  },
  sizeS: {
    fontSize: TypoSize.Paragraphe_s,
  },
  submitBtn: {
    alignSelf: 'center',
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 30,
    backgroundColor : Colors.Secondary_light_brand,
  },
  submitText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_m,
    color: 'white',
    textAlign: 'center',
  }
});

export default styles;
