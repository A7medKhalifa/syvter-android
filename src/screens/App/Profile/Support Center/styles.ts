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
    Title: {
        textAlign: 'right',
        fontSize: 22,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        marginBottom: 20,
        alignSelf: 'flex-end',
        marginVertical: 35
    },
    Button: {
        width: '100%',
        height: 70,
        resizeMode: 'contain',
        marginBottom: 20
    },
    Flatlist: {
        marginTop: 30
    }
})