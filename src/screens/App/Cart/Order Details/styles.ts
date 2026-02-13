import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    PriceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    Price: {
        fontSize: 12,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
    },
    DiscoutPrice: {
        fontSize: 13,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    sectionTitle: {
        textAlign: 'right',
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: Colors.primary,
        marginTop: 20
    },
    LottieContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Lottie: {
        height: 350,
        width: 350
    },
    MainDivider: {
        height: 1,
        width: '100%',
        backgroundColor: '#F2F2F2',
        marginVertical: 15
    },
    CardContainer: {
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        height: 105,
    },
    CardTextContainer: {
        width: '72%',
        height: '100%',
        paddingRight: 5,
        justifyContent: 'space-between',
        paddingBottom: 10
    },
    CardImagesContainer: {
        height: 105,
        width: '28%',
        backgroundColor: Colors.lwhite,
        borderRadius: 5,
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    BoxCardBigImage: {
        height: '100%',
        width: '100%',
        position: 'absolute',
        resizeMode: 'contain'
    },
    BoxCardSmallImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: 5,
        position: 'absolute',
        alignSelf: 'flex-end',
        bottom: 10
    },
    BoxCardSmallImageContainer: {
        height: 30,
        width: 30,
        backgroundColor: Colors.white,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    BoxCardSmallImage: {
        height: '100%',
        width: '100%',
        resizeMode: 'contain'
    },
    CardTitle: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        textAlign: 'right'
    },
    CardCategory: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicMedium,
        textAlign: 'right'
    },
    CardPrice: {
        fontSize: 17,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    CardCounter: {
        fontSize: 12,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#757575',
    },
    CardNum: {
        fontSize: 12,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: '#161D2D',
    },
    RowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    CardColor: {
        width: 15,
        height: 15,
        backgroundColor: Colors.primary,
        borderRadius: 15,
        marginTop: 4
    },
    OrderNumber: {
        fontSize: 14,
        fontWeight: '500',
        color: Colors.dWhite,
        fontFamily: Fonts.ArabicMedium,
        marginTop: 20
    },
    FailedProcess: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#F75555',
        marginRight: 5
    },
    DoneProcess: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.green,
        marginRight: 5
    },
    NotDoneProcess: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#757575',
        marginRight: 5
    },
    DoneLeftProcessText: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.green,
    },
    LeftProcessText: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#9e9e9e'
    },
    failedLeftProcessText: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#F75555'
    },
    ShippingLocationContainer: {
        height: 50,
        justifyContent: 'space-between',
        marginRight: 10
    },
    ShippingLocationTitle: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right'
    },
    ShippingLocationDescription: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#9e9e9e',
        textAlign: 'right'
    },
    DetailsContainer: {
        paddingVertical: 20,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 10,
        marginBottom: 30
    },
    TotalTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.primary,
        fontFamily: Fonts.ArabicMedium
    },
    TotalAmount: {
        fontSize: 15,
        fontWeight: '500',
        color: Colors.primary,
        fontFamily: Fonts.ArabicMedium
    },
    SuccessContainer: {
        padding: 20,
        width: '100%',
        backgroundColor: Colors.white,
        borderRadius: 28,
        alignItems: 'center',
        paddingVertical: 35
    },
    SuccessImage: {
        width: 190,
        height: 180,
        resizeMode: 'contain'
    },
    SuccessTitle: {
        fontSize: 20,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'center',
        marginTop: 10
    },
    SuccessSubTitle: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 20,
        marginVertical: 10,
        marginBottom: 35
    },
    RateButton: {
        marginTop: 20
    },
    BottomButtonsContainer: {
        paddingBottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 10
    }
})