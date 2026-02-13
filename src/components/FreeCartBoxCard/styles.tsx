import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    BoxCardContainer: {
        height: 260,
        width: '100%',
        borderRadius: 11,
        borderColor: '#F6F6F6',
        borderWidth: 1.5,
        flexDirection: 'row',
        marginBottom: 12
    },
    BoxCardInfoContainer: {
        height: '100%',
        width: '55%',
        borderRadius: 11,
        padding: 10,
        justifyContent: 'space-between'
    },
    BoxCardTitle: {
        textAlign: 'right',
        color: Colors.secBlack,
        fontSize: 15,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold
    },
    BoxCardCategory: {
        fontSize: 9,
        fontFamily: Fonts.ArabicBold,
        fontWeight: '500',
        color: Colors.ddWhite,
        textAlign: 'right'
    },
    BoxCardpoints: {
        fontSize: 9,
        fontFamily: Fonts.ArabicBold,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        textAlign: 'right'
    },
    Divider: {
        height: 1.5,
        backgroundColor: '#EFEFEF',
        width: '100%'
    },
    BoxCardImagesContainer: {
        height: '100%',
        width: '45%',
        backgroundColor: '#F6F6F6',
        borderTopRightRadius: 11,
        borderBottomRightRadius: 11,
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    DiscountContainer: {
        width: 40,
        height: 20,
        borderRadius: 8,
        backgroundColor: Colors.error,
        position: 'absolute',
        top: 13,
        right: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    NewContainer: {
        width: 40,
        height: 20,
        borderRadius: 8,
        backgroundColor: Colors.green,
        position: 'absolute',
        top: 13,
        alignItems: 'center',
        justifyContent: 'center',
    },
    NewValue: {
        fontSize: 11,
        fontWeight: '500',
        color: Colors.white,
        fontFamily: Fonts.ArabicMedium,
        marginTop: -4
    },
    DiscountValue: {
        fontSize: 11,
        fontWeight: '500',
        color: Colors.white,
        fontFamily: Fonts.ArabicMedium,
        marginTop: -2
    },
    BoxCardBigImage: {
        height: 190,
        width: '77%',
        position: 'absolute',
        bottom: 40
    },
    BoxCardSmallImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 25,
        paddingHorizontal: 5
    },
    BoxCardSmallImageContainer: {
        height: 55,
        width: '25%',
        backgroundColor: Colors.white,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    BoxCardSmallImage: {
        height: '80%',
        width: '80%',
        resizeMode: 'contain'
    },
    RowBetween: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    NumContainer: {
        width: 44,
        height: 35,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Quantity: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.black
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    CountContainer: {
        width: 25,
        height: 25,
        borderRadius: 4,
        backgroundColor: '#fff0e1',
        alignItems: 'center',
        justifyContent: 'center'
    },
    CountNum: {
        fontSize: 11,
        fontWeight: '500',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold
    },
    Rate: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#9e9e9e',
        marginRight: 2,
        marginTop: -2
    },
    CountTitle: {
        fontSize: 9,
        fontWeight: '400',
        color: Colors.dWhite,
        fontFamily: Fonts.ArabicBold,
        marginRight: 5
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    price: {
        fontSize: 13,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
    },
    discountPrice: {
        fontSize: 13,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    Button: {
        width: '70%',
        height: 40,
        backgroundColor: '#FFF2E5',
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center'
    },
    ButtonTitle: {
        fontSize: 9,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: Colors.primary
    }
})