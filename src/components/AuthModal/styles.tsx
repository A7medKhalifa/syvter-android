import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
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
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 20,
        marginVertical: 10,
        marginBottom: 35
    },
    closeModal: {
        position: 'absolute',
        right: 25,
        top: 20,
        width: 35,
        height: 35,
        // backgroundColor: '#f00',
        alignItems: 'center',
        justifyContent: 'center'
    }
})