import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    container: {
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#ddd',
        borderStyle: 'dashed',
        padding: 15,
        overflow: 'hidden'
    },
    Name: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack
    },
    Avatar: {
        height: 50,
        width: 50,
        borderRadius: 50
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 13
    },
    ImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: 10,
        flexWrap: 'wrap'
    },
    RateImage: {
        height: 80,
        width: 80,
        borderRadius: 5,
        marginLeft: 10,
        marginBottom: 5
    },
    description: {
        fontSize: 13,
        fontWeight: '400',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicMedium,
        textAlign: 'right',
    },
    NameContainer: {
        height: 50,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        paddingRight: 7
    },
    Date: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.dWhite,
        fontFamily: Fonts.ArabicMedium
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    RowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    Dots: {
        transform: [{ rotate: '90deg' }],
        position: 'absolute',
        top: 5,
        left: 10
    }
})