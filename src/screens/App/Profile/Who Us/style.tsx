import {Platform, StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  LogoContainer: {
    backgroundColor: Colors.primary,
    height: 210,
    width: 210,
    alignSelf: 'center',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  Logo: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
  },
  Title: {
    textAlign: 'right',
    fontSize: 22,
    fontWeight: Platform.OS == 'android' ? 'normal' : '700',
    color: Colors.secBlack,
    fontFamily: Fonts.ArabicBold,
    marginTop: 20,
    alignSelf: 'flex-end',
  },
  Description: {
    textAlign: 'right',
    fontSize: 13,
    fontWeight: '400',
    color: Colors.secBlack,
    fontFamily: Fonts.ArabicMedium,
    marginTop: 10,
    alignSelf: 'flex-end',
  },
});
