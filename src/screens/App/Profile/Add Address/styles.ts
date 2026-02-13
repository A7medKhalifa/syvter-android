import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    EmptyFav: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    ItemsContainer: {
        alignItems: 'center',
        paddingTop: 40
    },
    input: {
        width: '100%',
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 15,
        height: 120,
        padding: 15,
        marginTop: 5,
        textAlign: 'right',
        paddingVertical: 0,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '500',
        color: Colors.secBlack,
        marginBottom: 7
    },
    error: {
        fontFamily: Fonts.ArabicMedium,
        fontSize: 11,
        fontWeight: '400',
        color: Colors.error,
        marginBottom: 10,
        textAlign: 'right',
    },
})