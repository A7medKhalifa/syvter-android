import { Dimensions, Platform, StyleSheet } from 'react-native';
import { Colors } from 'theme/colors';
import Fonts from 'theme/fonsFamily';
const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15
  },
  containerStyle: {
    flex: 1,
  },
  btnStyle: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  layout: {
    width: width * .9,
    height: width * .4,
    marginTop: 20
  },
  columnWrapperStyle: {
    justifyContent: 'space-between',
    direction: 'rtl',
    marginTop: 5
  },
  Image: {
    width: '28%',
    height: 100,
    borderRadius: 10
  },
  subContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
    flex: 1,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border2
  },
  svgStyle: {
    width: 20,
    height: 20,
  },
  descStyle: {
    overflow: 'hidden',
  },
  title: {
    fontFamily: Fonts.ArabicBold,
    fontWeight: Platform.OS == 'android' ? 'normal' : '700',
    fontSize: 16,
    color: Colors.secBlack,
    width: '70%',
    textAlign: 'right',
    paddingHorizontal: 10
  },
  bodyContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    paddingBottom: 20
  },
  descriptionText: {
    fontFamily: Fonts.ArabicMedium,
    fontWeight: '400',
    fontSize: 13,
    color: Colors.secBlack,
    textAlign: 'right',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.border2,
    marginTop: 10,
    marginBottom: 10
  },
  ActivityIndicator:{
    marginTop:10
  }
})