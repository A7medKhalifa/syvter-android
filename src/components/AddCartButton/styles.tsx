import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        width: '100%',
        height: 42,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    Title: {
        color: Colors.white,
        fontFamily: Fonts.ArabicMedium,
        fontSize: 11,
        fontWeight: '500',
    },
    loader: {
        height: 20,
        width: 100
    }
})