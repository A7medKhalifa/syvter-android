import {StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  MainContainer: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Container: {
    width: '75%',
    borderWidth: 1,
    borderRadius: 14,
    borderColor: Colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    height: 55,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  Input: {
    width: '100%',
    height: 55,
    textAlign: 'right',
    fontFamily: Fonts.ArabicMedium,
    fontWeight: '700',
    fontSize: 13,
    color: Colors.secBlack,
  },
  error: {
    color: Colors.error,
    textAlign: 'right',
    fontFamily: Fonts.ArabicMedium,
    fontWeight: '400',
    fontSize: 12,
    marginBottom: 15,
  },
  CodeContainer: {
    width: '23%',
    height: 55,
    borderWidth: 1,
    borderRadius: 14,
    borderColor: Colors.border,
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  CodeText: {
    fontFamily: Fonts.ArabicBold,
    fontWeight: '500',
    fontSize: 13,
    color: Colors.secBlack,
    marginTop: 3,
  },
});
