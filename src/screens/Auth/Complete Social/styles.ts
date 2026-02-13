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
        marginBottom: 20
    },
    subTitle: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicRegular,
        textAlign: 'right',
        width: '100%',
        color: Colors.dWhite,
        marginBottom: 30,
        lineHeight: 20
    },
    Button: {
        marginTop: 30
    }
})