import {StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  EmptyFav: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row-reverse',
  },
  List: {
    marginTop: 25,
  },
});
