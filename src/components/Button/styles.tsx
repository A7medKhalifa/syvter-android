import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    container: {
        borderRadius: 16,
        width: '100%',
        height: 55,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    ErrorContainer: {
        borderRadius: 16,
        width: '100%',
        height: 55,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        backgroundColor: '#F75555'
    },
    NotFillContainer: {
        borderRadius: 16,
        width: '100%',
        height: 55,
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        borderColor: Colors.primary,
        borderWidth: 1,
    },
    Title: {
        color: Colors.white,
        fontFamily: Platform.OS == 'ios' ? Fonts.ArabicMedium : Fonts.ArabicMedium,
        fontSize: 14,
        fontWeight: '700',
    },
    NotFillTitle: {
        color: Colors.primary,
        fontFamily: Platform.OS == 'ios' ? Fonts.ArabicMedium : Fonts.ArabicMedium,
        fontSize: 14,
        fontWeight: '700',
    },
    loader: {
        height: 32,
        width: 100
    }
})