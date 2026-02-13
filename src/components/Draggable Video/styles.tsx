import {StyleSheet} from 'react-native';
import {Colors} from 'theme/colors';
import Fonts from 'theme/fonsFamily';

export const styles = StyleSheet.create({
  box: {
    width: 120,
    height: 170,
    backgroundColor: '#000',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    zIndex: 100,
    position: 'absolute',
  },
  // video: {
  //   width: 120,
  //   height: 170,
  // },

  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
    backgroundColor: '#f00',
  },
  videoContainer: {
    position: 'absolute',
    width: 150,
    height: 150,
    top: 0, // Start position at the center of the screen
    left: 0, // Start position at the center of the screen
    zIndex: 100,
  },
  videoTouchArea: {
    flex: 1,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  closeButton: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'black',
    fontWeight: 'bold',
  },
});
