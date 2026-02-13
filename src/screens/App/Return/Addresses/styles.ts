import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    sectionTitle: {
        textAlign: 'right',
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: Colors.primary,
        marginTop: 20
    },
    MainDivider: {
        height: 1,
        width: '100%',
        backgroundColor: '#F2F2F2',
        marginTop: 15
    },
    EmptyFav: {
        flex: 1,
        alignItems: 'center',
        width: '100%',
        height: 550,
        justifyContent: 'center'
    },
    LottieContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Lottie: {
        height: 350,
        width: 350
    },
    EmptyCartTitle: {
        fontSize: 23,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: '#353A62',
    },
    EmptyCartDescription: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#353A62',
        textAlign: 'center',
        marginTop: 10
    },
    Swipeout: {
        marginBottom: 15,
        backgroundColor: '#fff'
    }
})