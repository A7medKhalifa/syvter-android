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
    Title: {
        fontFamily: Fonts.ArabicBold,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontSize: 20,
        color: Colors.secBlack,
        textAlign: 'right'
    },
    DetailsContainer: {
        paddingVertical: 20,
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 10,
        marginBottom: 15,
        marginTop: 15
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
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
    HeaderRightContainer: {
        flexDirection: 'row',
        alignContent: 'center',
        justifyContent: 'flex-end',
        alignItems: 'center'
    },
    HeaderTextContainer: {
        height: 50,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        marginRight: 10
    },
    DeliveredToText: {
        fontSize: 16,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack
    },
    DeliveredToPlace: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.primary
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#EAEAEA',
        marginVertical: 20
    },
    FastDelivary: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        marginRight: 7,
        marginTop: -7,
        color: Colors.secBlack
    },
    FastDelivary2: {
        color: '#757575'
    },
    BottomButtonsContainer: {
        paddingBottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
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
        width: 220,
        height: 180,
        resizeMode: 'contain'
    },
    SuccessTitle: {
        fontSize: 20,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'center',
        marginTop: 20
    },
    SuccessSubTitle: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.dWhite,
        textAlign: 'center',
        lineHeight: 20,
        marginVertical: 15,
        marginBottom: 25
    }
})