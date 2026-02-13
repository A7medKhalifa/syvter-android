import { Dimensions, Platform, StyleSheet } from "react-native";
const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export const  styles = StyleSheet.create({
    bottomSheetContainer: {
      height: SCREEN_HEIGHT,
      width: '100%',
      backgroundColor: 'white',
      position: 'absolute',
      top: SCREEN_HEIGHT,
      borderRadius: 25,
    },
    line: {
      width: 75,
      height: 4,
      backgroundColor: 'grey',
      alignSelf: 'center',
      marginVertical: 15,
      borderRadius: 2,
    },
  });