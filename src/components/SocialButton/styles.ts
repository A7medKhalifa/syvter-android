import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        width: '47%',
        height: 55,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
    },
    Title: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicRegular,
        color: Colors.secBlack,
        marginRight: 7
    }
})