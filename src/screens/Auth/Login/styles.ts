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
        marginBottom: 30
    },
    SocialContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5
    },
    button: {
        marginTop: 30
    },
    ChangePasswordText: {
        color: Colors.primary,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        textDecorationLine: 'underline',
        textAlign:'right'
    },
    SocialTitle: {
        fontSize: 16,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.ddWhite,
        textAlign: 'center',
        marginVertical: 20
    },
    HaveAccount1: {
        fontSize: 15,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        textAlign: 'center',
        position: 'absolute',
        bottom: 45,
        alignSelf: 'center'
    },
    HaveAccount2: {
        color: Colors.primary
    }
})