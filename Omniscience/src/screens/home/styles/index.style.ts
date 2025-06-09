import {StyleSheet} from 'react-native';
import {Colors, TypoSize, Typo} from '../../../constants/constant';

const styles = StyleSheet.create({
  searchContainer: {
    backgroundColor: Colors.Neutral_white,
    borderRadius: 10,
    margin: 20,
    padding: 15,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    textAlign: 'center',
  },
});

export default styles;
