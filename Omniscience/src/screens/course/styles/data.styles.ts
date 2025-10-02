import {StyleSheet} from 'react-native';
import {Colors, Typo, TypoSize} from '../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 15,
    marginBottom: 30,
  },
  title: {
    fontFamily: Typo.Michroma_Regular,
    textAlign: 'center',
    marginVertical: 10,
    fontSize: TypoSize.Header_s,
  },
  chaptersTitle: {
    fontFamily: Typo.Michroma_Regular,
    textAlign: 'center',
    marginVertical: 15,
    fontSize: TypoSize.Header_xxs,
  },
  sectionTitle: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Paragraphe_lm,
    marginBottom: 10,
  },
  content: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_m,
    marginBottom: 25,
    textAlign: 'justify',
  },
});

export default styles;
