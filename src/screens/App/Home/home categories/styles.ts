import {StyleSheet, Dimensions, Platform} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';
const {width} = Dimensions.get('screen');

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  containerStyle: {
    width: width * 0.2,
    height: width * 0.2,
    borderRadius: width * 0.2,
    marginTop: 10,
  },
  layout2: {
    height: 270,
    width: width * 0.9,
    borderRadius: 18,
    zIndex: 100,
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
    direction: 'rtl',
    marginTop: 5,
  },
  FlatList: {
    marginTop: 20,
  },
  ActivityIndicator: {
    marginBottom: -20,
  },
});
