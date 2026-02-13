import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        width: '100%',
        borderWidth: 1,
        borderRadius: 14,
        borderColor: Colors.border,
        flexDirection: 'row',
        alignItems: 'center',
        height: 55,
        paddingHorizontal: 15,
        justifyContent: 'space-between',
        marginBottom:15
    },
    Input: {
        height: 55,
        textAlign: 'right',
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '700',
        paddingRight: 15,
        fontSize: 13,
        color:Colors.secBlack
    },
    IconContainer: {
        width: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    error: {
        color: Colors.error,
        textAlign: 'right',
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        fontSize: 12,
        marginBottom:15
    }
})