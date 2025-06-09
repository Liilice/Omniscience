import {StyleSheet} from 'react-native';
import { Colors , TypoSize, Typo} from '../../../../constants/Constant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    margin: 20,
    padding: 15,
  },
  titleContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  title: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Paragraphe_xxs,
  },
  infoContainer: {
    backgroundColor: Colors.Neutral_light_gray,
    borderRadius: 5,
    marginBottom: 20,
  },
  elementContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    padding: 15,
    borderBottomColor: "#4B3E4D33"
  },
  imgTextBlock: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  logout: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    padding: 15,
    borderBottomColor: "#4B3E4D33"
  },
  elementText: {
    fontSize : TypoSize.Paragraphe_xs,
    fontFamily : Typo.IBMPlexMono_Regular, 
    marginLeft : 15,
  }
});

export default styles;
