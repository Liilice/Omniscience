import {StyleSheet} from 'react-native';
import {Colors, TypoSize, Typo} from '../../../constants/constant';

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
    fontSize: TypoSize.Header_m,
    position: 'absolute',
    right: '40%'
  },
  label: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_m,
    marginBottom: 5,
  },
  input: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_m,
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
    fontSize: TypoSize.Paragraphe_m,
    color: 'white',
    padding: 15,
    textAlign: 'center',
  },
});

export default styles;
