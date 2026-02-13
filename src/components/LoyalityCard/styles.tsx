import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    CardContainer: {
        width: 185,
        height: 290,
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: 10
    },
    shadow: {
        width: 185,
        height: 290,
        backgroundColor: '#ffffff75',
        borderRadius: 12,
        position: 'absolute',
        zIndex: 100
    },
    TopCard: {
        height: 170,
        backgroundColor: '#FAFAFA',
        borderRadius: 12,
    },
    BottomCard: {
        padding: 5,
        justifyContent: 'space-between',
        height: 110,
        paddingVertical: 10
    },
    BoxCardBigImage: {
        height: '97%',
        width: '97%',
        resizeMode: 'contain',
        borderRadius: 12
    },
    BoxCardSmallImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        marginBottom: 25,
        paddingHorizontal: 25,
        position: 'absolute',
        bottom: -15
    },
    BoxCardSmallImageContainer: {
        height: 50,
        width: '20%',
        backgroundColor: Colors.white,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 3
    },
    BoxCardSmallImage: {
        height: '100%',
        width: '100%',
        resizeMode: 'contain'
    },
    Title: {
        fontSize: 12,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicBold,
        textAlign: Platform.OS == 'android' ? 'right' : 'left'
    },
    Counter: {
        fontSize: 9,
        fontWeight: '500',
        color: '#757575',
        textAlign: Platform.OS == 'android' ? 'right' : 'left',
        fontFamily: Fonts.ArabicBold
    },
    Points: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        textAlign: 'left',
        fontFamily: Fonts.ArabicBold
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    Rate: {
        fontSize: 12,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#9e9e9e',
        marginLeft: 2,
        marginTop:4
    },
    RowBetween: {
        flexDirection: Platform.OS == 'android' ? 'row-reverse' : 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    NewContainer: {
        width: 45,
        height: 20,
        borderRadius: 8,
        backgroundColor: '#FEC832',
        position: 'absolute',
        top: 13,
        left: 13,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },
    NewContainer2: {
        width: 45,
        height: 20,
        borderRadius: 8,
        backgroundColor: '#FEC832',
        position: 'absolute',
        top: 13,
        right: 13,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },
    NewValue: {
        fontSize: 10,
        fontWeight: '500',
        color: Colors.secBlack,
        fontFamily: Fonts.ArabicMedium,
        marginTop: -4
    },
})