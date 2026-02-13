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
    SelectProductsSlider: {
        marginTop: 30,
        marginBottom: 25,
        alignSelf: 'center'
    },
    MainTitle: {
        fontSize: 18,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        textAlign: 'right',
        marginTop: -10,
        marginBottom: 15
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: Colors.border2,
        marginBottom: 20
    },
    TopContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    BottomContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    TextContainer: {
        alignItems: 'flex-end',
        justifyContent: 'space-around',
        height: 65,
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
        justifyContent: 'flex-end'
    },
    Price: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
        marginTop: 3
    },
    DiscoutPrice: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    RateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 3,
        marginRight: 40
    },
    Rate: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
    },
    ImageContainer: {
        height: 65,
        width: 65,
        borderRadius: 12,
        backgroundColor: Colors.lwhite,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Image: {
        height: '90%',
        width: '90%',
        resizeMode: 'contain'
    },

    DropDownContainer: {
        width: 90,
        height: 45,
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
    },
    BottomConatiner: {
        width: '100%',
        paddingVertical: 30,
    },
    BottomTitleContainer: {
        height: 32,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginBottom: 10,
        marginTop: -15
    },
    numContainer: {
        height: '100%',
        paddingHorizontal: 7,
        backgroundColor: '#FFF0E1',
        borderRadius: 7,
        alignItems: 'center',
        justifyContent: 'center'
    },
    ButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    num: {
        fontSize: 11,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold
    },
    numTitle: {
        fontSize: 12,
        fontWeight: '400',
        color: '#BDBDBD',
        fontFamily: Fonts.ArabicMedium,
        marginHorizontal: 10,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    price: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    discountPrice: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
        marginTop: 3
    },
    BoxTypeContainer: {
        width: '100%',
        height: 70,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    BoxTypeTextContainer: {
        justifyContent: 'space-between',
        height: '100%',
    },
    BoxTypeTitle: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right'
    },
    BoxTypeImageContainer: {
        height: 80,
        width: 80,
        borderRadius: 12,
        backgroundColor: Colors.lwhite,
        marginHorizontal: 10,
        alignItems: 'center',
        justifyContent: 'center'
    },
    BoxTypeImage: {
        height: '60%',
        width: '60%',
        resizeMode: 'contain'
    }
})