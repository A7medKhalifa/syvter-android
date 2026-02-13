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
    SocialTitle: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.ddWhite,
        textAlign: 'center',
        marginVertical: 20
    },
    Button: {
        marginTop: 10
    },
    SocialContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 5
    },
    HaveAccount1: {
        fontSize: 16,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        textAlign: 'center',
        marginTop: 35,
        marginBottom: 20
    },
    HaveAccount2: {
        color: Colors.primary
    },
    Text: {
        color: Colors.dWhite,
        fontFamily: Fonts.ArabicBold,
        fontWeight: '500',
        textAlign: 'right',
        fontSize: 12,
        marginBottom: 20
    },
    Text2: {
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
        fontWeight: '700',
        textAlign: 'right'
    },
    Modal: {
        backgroundColor: Colors.white,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        maxHeight: '75%'
    },
    ModalHead: {
        color: '#CACACA',
        fontSize: 18,
        fontFamily: Fonts.ArabicBold,
        marginBottom: 15
    },
    ModalDes: {
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        color: Colors.black,
        textAlign: 'right',
    }
})