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
    EmptyFav: {
        flex: 1,
        alignItems: 'center',
        width: '100%',
        height: 550,
        justifyContent: 'center'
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
    EmptyCartTitle: {
        fontSize: 23,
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
    fakeRight: {
        width: '33%',
        height: 60,
        position: 'absolute',
        zIndex: 100,
        right: 0,
    },
    fakeLeft: {
        width: '33%',
        height: 60,
        position: 'absolute',
        zIndex: 100,
        alignSelf: 'center'
    },
    fakeCenter: {
        width: '33%',
        height: 60,
        position: 'absolute',
        zIndex: 100,
        left: 0,
    },
    CardContainer: {
        width: '100%',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        padding: 20,
        alignItems: 'flex-end'
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    TopCardContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
    },
    TopCardTextContainer: {
        justifyContent: 'space-between',
        marginRight: 10,
        height: 45,
        alignItems: 'flex-end'
    },
    OrderNum: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        textTransform: 'uppercase',
        color: Colors.black,
    },
    OrderDate: {
        fontSize: 10,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        textTransform: 'uppercase',
        color: Colors.primary
    },
    Divider: {
        backgroundColor: '#EAEAEA',
        height: 1,
        width: '95%',
        marginVertical: 15
    },
    OrderStatues1: {
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '500',
        color: Colors.ddWhite,
        fontSize: 13
    },
    OrderStatues2: {
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '500',
    },
})