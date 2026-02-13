import {StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    justifyContent: 'center',
  },
  Img: {
    width: '100%',
    height: '70%',
    resizeMode: 'contain',
  },
  CloseButton: {
    right: 25,
    top: 35 / 2,
    backgroundColor: Colors.primary,
    height: 35,
    width: 35,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 100,
    alignSelf: 'flex-end',
  },
});
