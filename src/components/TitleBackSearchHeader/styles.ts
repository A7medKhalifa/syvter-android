import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between'
    },
    SearchContainer: {
        height: 60,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
        paddingHorizontal: 10,
        justifyContent: 'space-between'
    },
    Title: {
        fontSize: 17,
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
        justifyContent: 'center'
    },
    BackButton2: {
        width: 60,
        height: 60,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Input: {
        fontSize: 16,
        fontWeight: '300',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        marginRight: 8,
        marginTop: -5,
        width: '80%',
        textAlign: 'right'
    },
    FilterContainer: {
        width: 25,
        alignItems: 'center',
        height: '100%',
        justifyContent: 'center'
    },
    TextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
})