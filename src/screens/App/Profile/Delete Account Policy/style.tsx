import { Platform, StyleSheet } from 'react-native';
import { Colors } from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15
  },
  Icon: {
    alignSelf: 'center',
    marginVertical: 30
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
    width: '90%',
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
  SuccessContainer: {
    padding: 20,
    width: '100%',
    backgroundColor: Colors.white,
    borderRadius: 28,
    alignItems: 'center',
    paddingVertical: 35
  },
  SuccessImage: {
    width: 190,
    height: 180,
    resizeMode: 'contain'
  },
  SuccessTitle: {
    fontSize: 20,
    fontWeight: Platform.OS == 'android' ? 'normal' : '700',
    fontFamily: Fonts.ArabicBold,
    color: Colors.secBlack,
    textAlign: 'center',
    marginTop: 10
  },
  SuccessSubTitle: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: Fonts.ArabicMedium,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 20,
    marginVertical: 15,
    marginBottom: 35,
    paddingHorizontal: 10
  },
  RowBettween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
})