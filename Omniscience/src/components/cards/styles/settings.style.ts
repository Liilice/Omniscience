import {StyleSheet} from 'react-native';
import {Colors, TypoSize} from '../../../constants/colors';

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
    fontSize: TypoSize.Header_xs,
  },
  infoContainer: {
    backgroundColor: Colors.Neutral_light_gray,
    borderRadius: 5,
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
    fontSize : TypoSize.Paragraphe_xs
  }
});

export default styles;
