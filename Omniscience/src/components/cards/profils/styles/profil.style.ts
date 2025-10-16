import { StyleSheet } from 'react-native';
import { Colors , TypoSize, Typo} from '../../../../constants/constant';

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    margin: 20,
    padding: 15,
  },
  flexContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  nameContainer: {
    flex: 1,
    marginLeft: 10,
  },
  name: {
    fontSize: TypoSize.Header_xs,
    fontFamily: Typo.Michroma_Regular,
  },
  infoLabel : {
    fontSize: TypoSize.Paragraphe_m,
    fontFamily: Typo.Michroma_Regular,
  }
});

export default styles;
