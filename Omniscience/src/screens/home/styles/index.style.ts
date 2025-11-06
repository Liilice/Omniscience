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
  titleText: {
    fontFamily: Typo.Michroma_Regular,
    fontSize: TypoSize.Header_xs,
    textAlign: 'center',
  },
  renderItemView: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  renderItemText: {
    fontFamily: Typo.IBMPlexMono_Regular,
    fontSize: TypoSize.Paragraphe_s
    
  }
});

export default styles;
