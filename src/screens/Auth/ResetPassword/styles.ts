import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
                paddingHorizontal: 20
    },
    Title: {
        marginTop: 70,
        textAlign: 'right',
        fontSize: 30,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        marginBottom: 15
    },
    subTitle: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicRegular,
        textAlign: 'right',
        width: '100%',
        color: Colors.dWhite,
        marginBottom: 25
    },
    SocialTitle: {
        fontSize: 16,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.ddWhite,
        textAlign: 'center',
        marginVertical: 20
    },
    Button: {
        marginTop: 30
    },
    SocialContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5
    },
    SuccessContainer: {
        padding: 20,
        width: '100%',
        backgroundColor: Colors.white,
        borderRadius: 28,
        alignItems: 'center',
        paddingVertical:35
    },
    SuccessImage: {
        width: 180,
        height: 180
    },
    SuccessTitle: {
        fontSize: 20,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'center'
    },
    SuccessSubTitle: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.dWhite,
        textAlign: 'center',
        lineHeight: 20,
        marginVertical: 20,
        marginBottom: 35,
        paddingHorizontal:20
    }
})