import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";
const { width } = Dimensions.get('screen')

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    separetor: {
        height: 15,
        backgroundColor: '#fff'
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    FastDelivary: {
        fontSize: 13,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        marginRight: 7,
        marginTop: -7,
        color: Colors.secBlack
    },
    containerStyle: {
        width: 200,
        height: 200,
    },
    layout2: {
        height: 270,
        width: width * .9,
        borderRadius: 18,
        zIndex: 100,
    },
    DetailsContainer: {
        paddingVertical: 20,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 10,
        marginBottom: 20
    },
    HeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20
    },
    ChangeButton: {
        width: 70,
        height: 30,
        backgroundColor: Colors.lwhite,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    ChangeButtonText: {
        fontSize: 11,
        fontWeight: '400',
        color: Colors.primary,
        fontFamily: Fonts.ArabicMedium,
        marginTop: -3
    },
    HeaderRightContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'flex-end',
        alignItems: 'center',
        width: '70%'
    },
    HeaderTextContainer: {
        height: 50,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        marginRight: 10,
        width: '83%',
    },
    DeliveredToText: {
        fontSize: 15,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
    },
    DeliveredToPlace: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.primary
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: Colors.border,
        marginBottom: 12
    },
    PromoContainer: {
        height: 60,
        width: '100%',
        paddingHorizontal: 15,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        marginBottom: 20
    },
    PromoButton: {
        fontSize: 16,
        fontWeight: '500',
        color: Colors.primary,
        fontFamily: Fonts.ArabicMedium,
    },
    PromoInputContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '80%',
        justifyContent: 'flex-end',
        height: '100%'
    },
    PromoInput: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.black,
        marginRight: 10
    },
    DetailLineContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    DetailLineTitle: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.ddWhite
    },
    DetailLineValue: {
        fontSize: 15,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.primary
    },
    RowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
    LottieContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Lottie: {
        height: 350,
        width: 200
    },
    EmptyCartTitle: {
        fontSize: 24,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: '#353A62',
    },
    EmptyCartDescription: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#353A62',
        textAlign: 'center',
        marginTop: 10
    },
    CartMethods: {
        marginVertical: 15,
    },
    closeModal: {
        width: 35,
        height: 35,
        alignItems: 'center',
        justifyContent: 'center'
    },
    PromoContainer1: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FBFBFB',
        padding: 15,
        marginBottom: 20,
        borderRadius: 8
    },
    PromoVal: {
        color: Colors.primary,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        fontSize: 15
    },
    BoxTitle: {
        textAlign: 'right',
        fontSize: 18,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        marginTop: 0,
        marginBottom: 18
    },
    columnWrapperStyle: {
        justifyContent: 'space-between',
        flexDirection: 'row-reverse',
        // alignSelf: 'flex-end'
    },
    PaymentCard: {
        width: '100%',
        padding: 10,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15
    },
    ActivePaymentCard: {
        width: '100%',
        padding: 10,
        borderWidth: 1,
        borderColor: '#1BAC4B',
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 15,
        backgroundColor: 'rgba(27, 172, 75, 0.10)'
    },
    PaymentTitle: {
        color: Colors.black,
        fontFamily: Fonts.ArabicBold,
        fontWeight: '700',
        fontSize:15
    },
    PaymentTitleActive: {
        color: '#1BAC4B',
        fontFamily: Fonts.ArabicBold,
        fontWeight: '700',
        fontSize:15
    },
    PaymentDes: {
        color: '#BDBDBD',
        fontFamily: Fonts.ArabicBold,
        fontWeight: '400',
        fontSize:13
    },
})