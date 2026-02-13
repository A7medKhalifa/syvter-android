import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    container: {
        padding: 15,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 10,
        width: '100%',
    },
    TopContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    TextContainer: {
        alignItems: 'flex-end',
        width: '75%',
        marginRight: 5,
    },
    Title: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        textAlign: 'right',
        width:'90%'
    },
    description: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.primary,
        textAlign: 'right'
    },
    Divider: {
        height: 1,
        width: '100%',
        backgroundColor: Colors.border,
        marginVertical: 20
    },
    RowEnd: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    Address: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#9e9e9e',
        marginRight: 10,
        marginTop:-5
    }
})