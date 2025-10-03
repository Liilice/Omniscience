import {StyleSheet} from 'react-native';
import {Colors, TypoSize, Typo} from '../../../constants/constant';
import {Dimensions} from 'react-native';

const width = Dimensions.get('window').width;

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
  slideItem: {
    backgroundColor: Colors.Neutral_white,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
    width: width - 60,
    marginHorizontal: 30,
    paddingHorizontal: 20,
    paddingVertical: 25,
    borderRadius: 15,
  },
  titleText: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Header_xs,
    textAlign: 'center',
  },
});

export default styles;
