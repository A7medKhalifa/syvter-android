
import { StyleSheet, Dimensions, Platform } from 'react-native'
import { Colors } from 'theme/colors'
import Fonts from 'theme/fonsFamily'

export const styles = StyleSheet.create({
    SafeAreaView: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20
    },
    WebView: {
        flex: 1,
    },
    Lottie: {
        height: '100%',
        width: '100%'
    },
    Fake: {
        height: 100,
        width: 100,
        backgroundColor: Colors.white,
        position: 'absolute',
        right: 0,
        zIndex: 1,
        top: 0
    }
})