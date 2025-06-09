import {StyleSheet} from 'react-native';
import {Colors, TypoSize, Typo} from '../../../constants/Constant';

const styles = StyleSheet.create({
  container: {
    marginTop: 0,
    marginRight: 20,
    marginBottom: 20,
    marginLeft: 20,
    borderRadius: 10,
    backgroundColor: Colors.Neutral_white,
    padding: 15,
  },
  title: {
    fontFamily: Typo.Michroma_Regular,
    textAlign: 'center',
    fontSize: TypoSize.Header_md,
  },
  label: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_xs,
    marginBottom: 5,
  },
  input: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_xs,
    backgroundColor: Colors.Neutral_light_gray,
    borderRadius: 5,
    marginBottom: 20,
    padding: 15,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  buttonValid: {
    backgroundColor: Colors.Secondary_light_brand,
    width: '50%',
    alignSelf: 'center',
    borderRadius: 10,
  },
  buttonInvalid: {
    backgroundColor: Colors.Secondary_light_brand,
    width: '50%',
    alignSelf: 'center',
    borderRadius: 10,
    opacity: 0.5, 
    pointerEvents: 'none',
  },
  buttonText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_xs,
    color: 'white',
    padding: 15,
    textAlign: 'center',
  },
});

export default styles;
