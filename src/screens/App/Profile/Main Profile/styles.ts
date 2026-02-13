import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";
const { width } = Dimensions.get("window");

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    ProfileContainer: {
        backgroundColor: Colors.primary,
        width: '100%',
        paddingHorizontal: 20,
        height: 90,
        marginBottom: 20
    },
    RowBettween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    StatusBar: {
        flex: 0,
        backgroundColor: Colors.primary
    },
    RowEnd: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end'
    },
    DataCointainer: {
        backgroundColor: Colors.white,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        borderRadius: 18,
        padding: 10,
        marginTop: 45,
        zIndex: 100,
        alignSelf: 'center',
    },
    DataHead: {
        flexDirection: 'row',
        // alignItems: 'center',
        width: '100%',
        justifyContent: 'flex-end',
    },
    UserName: {
        fontSize: 22,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        paddingHorizontal: 10,
        color: Colors.secBlack,
        textAlign: 'right',
    },
    EditTitle: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        paddingHorizontal: 10,
        color: Colors.primary,
        textAlign: 'right',
    },
    Avatar: {
        height: 64,
        width: 64,
        borderRadius: 64,
        backgroundColor: Colors.primary,
        resizeMode: 'contain'
    },
    CartText: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        paddingHorizontal: 20,
        color: Colors.secBlack,
        textAlign: 'right',
        marginTop: -5
    },
    CartTextError: {
        fontSize: 15,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        paddingHorizontal: 20,
        color: '#F75555',
        textAlign: 'right',
        marginTop: -5
    },
    Chevron: {
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: '#f4f4f4',
        marginVertical: 15
    },
    SuccessContainer: {
        padding: 20,
        width: '100%',
        backgroundColor: Colors.white,
        borderRadius: 28,
        alignItems: 'center',
        paddingVertical: 35
    },
    FakeView: {
        height: 40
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
    SuccessTitle2: {
        fontSize: 19,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        color: '#353A62',
        textAlign: 'center',
        marginTop: 30,
        paddingHorizontal: 20,
        marginBottom:10
    },
    SuccessSubTitle: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 20,
        marginVertical: 15,
        marginBottom: 35,
        paddingHorizontal: 10
    },
    Version: {
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#64748B',
        marginTop: -15
    },
    ShareContainer: {
        height: 370,
        width: '100%',
        backgroundColor: Colors.primary,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'space-around',
    },
    ShareImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0
    },
    ShareTopImage: {
        height: 145,
        width: 145,
        marginTop: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    ShareNumber: {
        fontSize: 58,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        textAlign: 'center',
        color: Colors.primary,
        marginLeft: 12,
        marginTop: 12
    },
    ShareText: {
        fontSize: 22,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        textAlign: 'center',
        color: Colors.white,
        paddingHorizontal: 20
    },
    ShareCode: {
        fontSize: 16,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        textAlign: 'center',
        color: Colors.white
    },
    ShareButton: {
        backgroundColor: Colors.white,
        width: '90%',
        marginBottom: 15
    },
    ShareButtonText: {
        color: Colors.primary
    }
})