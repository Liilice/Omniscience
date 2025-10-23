import {StyleSheet} from 'react-native';
import {Colors, TypoSize, Typo} from '../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
    marginRight: 20,
    marginBottom: 20,
    marginLeft: 20,
    borderRadius: 10,
    backgroundColor: Colors.Neutral_white,
    padding: 15,
  },
  close: {
    position: 'absolute',
    top: 15,
    right: 15,
    padding: 20,
  },
  tabContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 35,
  },
  tab: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Header_s,
    textAlign: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#000',
    paddingBottom: 6,
  },
  formik: {
    marginTop: 25,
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
  forgotPassword: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    marginBottom: 15,
  },
  forgotPasswordText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_m,
    fontStyle: 'italic',
  }
});

export default styles;
