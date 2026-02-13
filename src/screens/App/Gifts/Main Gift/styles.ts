import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.primary,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    PointsCard: {
        width: '100%',
        paddingVertical: 15,
        paddingHorizontal: 20,
        backgroundColor: '#ffa652',
        borderRadius: 16,
        alignItems: 'flex-end',
        marginTop: 30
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
    Row: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    LoyalityTitleContainer: {
        height: 90,
        justifyContent: 'space-between',
        paddingBottom: 20
    },
    MainLoyalityNum: {
        fontSize: 42,
        fontWeight: 'bold',
        fontFamily: Fonts.ArabicBold,
        color: Colors.white,
        textAlign: 'right'
    },
    MainLoyalityTitle: {
        fontSize: 15,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.white,
        textAlign: 'right'
    },
    MainLoyalityTitle2: {
        fontSize: 24,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.white,
        fontFamily: Fonts.ArabicBold,
        marginTop: 10,
        textAlign: 'right'
    },
    MainLoyalityDescription: {
        fontSize: 11,
        fontWeight: '400',
        color: Colors.white,
        fontFamily: Fonts.ArabicMedium,
        marginTop: 10,
        textAlign: 'right'
    },
    LineContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: 25
    },
    SeeMore: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.white
    },
    LineTitle: {
        fontSize: 15,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.white
    },
    BoxCardBigImage: {
        height: '97%',
        width: '97%',
        resizeMode: 'contain'
    },
    BoxCardSmallImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 25,
        paddingHorizontal: 25,
        position: 'absolute',
        bottom: -10
    },
    BoxCardSmallImageContainer: {
        height: 50,
        width: '20%',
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
    FlatListContainer: {
        direction: 'rtl',
        marginTop: 18,
        flexGrow: 0,
        marginBottom: 20
    },
    Modal: {
        backgroundColor: Colors.white,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        maxHeight: '75%'
    },
    ModalHead: {
        color: '#CACACA',
        fontSize: 18,
        fontFamily: Fonts.ArabicBold,
        marginBottom: 15
    },
    ModalDes: {
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        color: Colors.black,
        textAlign: 'right',
    }
})