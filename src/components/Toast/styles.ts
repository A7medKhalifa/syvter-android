import {StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'absolute',
    bottom: 105,
    alignSelf: 'center',
    zIndex: 100,
    paddingHorizontal: 20,
  },
  ErrorToastContainer: {
    backgroundColor: '#F75555',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignSelf: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 15,
    paddingVertical: 17,
    zIndex: 100,
  },
  toastContainer: {
    backgroundColor: Colors.green,
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignSelf: 'flex-end',
    flexDirection: 'row',
    // paddingHorizontal: 20,
    gap: 15,
    // paddingVertical: 17,
    zIndex: 100,
    padding: 17,
  },
  toastRow: {
    width: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  toastText: {
    color: Colors.white,
    fontFamily: Fonts.ArabicMedium,
    fontSize: 15,
    textAlign: 'right',
  },
});
