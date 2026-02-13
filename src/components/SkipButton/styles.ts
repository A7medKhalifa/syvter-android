import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        width: 97,
        height: 55,
        borderRadius: 14,
        borderColor: Colors.border,
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Title: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.border,
        fontFamily:Fonts.ArabicRegular
    }
})