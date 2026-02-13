import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        zIndex: 100
    },
    FakeView: {
        width: 60
    },
    Title: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.black,
        fontFamily:Fonts.ArabicMedium
    },
    BackButton: {
        width: 60,
        height: 60,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
    }
})