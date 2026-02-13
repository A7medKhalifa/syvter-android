import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    Chevron: {
        transform: [{
            rotate: '90deg'
        }]
    },
    LineContainer: {
        height: 70,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    TextContainer: {
        alignItems: 'flex-end',
        width: '80%',
    },
    Title: {
        fontSize: 16,
        fontFamily: Fonts.ArabicBold,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.black
    },
    SubTitle: {
        fontSize: 14,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        color: '#757575',
    },
    divider: {
        height: 1,
        backgroundColor: Colors.border,
        width: '100%',
        alignSelf: 'center',
    },
    slider: {
        width: '100%',
        height: 200,
        backgroundColor: '#f00',
        marginTop: 2,
        marginLeft: 3,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    ButtonContainer: {
        height: 100,
        width: '100%',
        alignItems: 'center',
        marginTop: 20,
        backgroundColor: Colors.white,
        flexDirection: 'row',
        justifyContent: 'space-between'
    }
})