import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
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
        justifyContent: 'space-between',
        paddingRight: 15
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
    BackButton: {
        width: '100%',
        height: 60,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center'
    },
    SearchTitle: {
        fontSize: 16,
        fontWeight: '300',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.ddWhite,
        marginRight: 8,
        marginTop: -5
    },
    Input: {
        fontSize: 16,
        fontWeight: '300',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        marginRight: 8,
        marginTop: Platform.OS == 'ios' ? -5 : 0,
        textAlign: 'right',
    },
})