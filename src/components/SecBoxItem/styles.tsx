import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    TopContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    RateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 3,
        gap: 3
    },
    RowBetween: {
        justifyContent: 'space-between',
        width: '50%',
        flexDirection: 'row',
        alignItems: 'center'
    },
    Quantity: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.black
    },
    Rate: {
        fontSize: 10,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
    },
    BottomContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 15,
    },
    TextContainer: {
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        height: 70,
        paddingRight: 10,
        width: '100%'
    },
    Title: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicMedium,
        width: '80%',
        textAlign: 'right',
    },
    PriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    PriceContainer2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '80%',
    },
    Price: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
    },
    DiscoutPrice: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    ImageContainer: {
        height: 70,
        width: 70,
        borderRadius: 12,
        backgroundColor: Colors.lwhite,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Image: {
        height: '100%',
        width: '100%',
        resizeMode: 'contain'
    },
    CounterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    NumContainer: {
        width: 40,
        height: 30,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: -7
    },
    SubQuantity: {
        fontSize: 10,
        fontWeight: Platform.OS == 'android' ? 'normal' : '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.black
    },
    DropDownContainer: {
        width: 90,
        height: 35,
        backgroundColor: Colors.lwhite,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
    },
    DropDownText: {
        fontSize: 12,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        marginTop: -5,
        marginLeft: 5
    },
    DropDownColor: {
        width: 12,
        height: 12,
        backgroundColor: Colors.green,
        borderRadius: 10,
        marginLeft: 5
    }
})