import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  rotateArrow: {
    transform: [{rotate: '180deg'}],
    alignSelf: 'flex-start',
    // margin: 20,
    borderWidth: 1,
    borderColor: 'black',
    borderStyle: 'solid',
    padding: 5,
    borderRadius: '100%',
  },
});

export default styles;
