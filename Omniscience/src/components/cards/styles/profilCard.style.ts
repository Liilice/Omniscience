import { StyleSheet } from 'react-native';
import {Colors, TypoSize} from '../../../constants/colors';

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
    fontSize: TypoSize.Header_xs
  },
  infoLabel : {
    fontSize: TypoSize.Paragraphe_xs
  }
});

export default styles;
