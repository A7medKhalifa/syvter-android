import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: '#1E1E1E',
        // paddingHorizontal: 20,
        alignItems: "center",
        paddingTop: 15
    },
    Title: {
        textAlign: 'right',
        fontSize: 28,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        marginBottom: 20,
        alignSelf: 'flex-end'
    },
    contentContainerStyle: {
        alignItems: "center",
        flexGrow: 1,
        justifyContent: 'space-between',
    },
    DataContainer: {
        height: '85%',
        backgroundColor: '#fff',
        paddingHorizontal: 20,
        borderTopRightRadius: 40,
        borderTopLeftRadius: 40
    },
    Button: {
        width: '100%',
        marginVertical: 30,
    },
    DeleteAccountButton: {
        width: '100%',
        height: 90,
        resizeMode: 'contain'
    },
    ChangePassIcon: {
        marginVertical: 40,
        marginTop: 45,
        alignSelf: 'center',
    }
})