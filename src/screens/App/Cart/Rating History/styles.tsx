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
    BackContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'flex-end',
        gap: 15
    },
    HeaderTitle: {
        fontSize: 18,
        fontWeight: '500',
        color: Colors.black,
        fontFamily: Fonts.ArabicMedium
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
    BackButton: {
        width: 60,
        height: 60,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    HeaderTitleContainer: {
        alignItems: 'flex-end',
        height: 55,
        justifyContent: 'space-between'
    },
    RatingHeader: {
        fontSize: 16,
        marginTop: -3,
        fontWeight: '500',
        color: Colors.black,
        fontFamily: Fonts.ArabicMedium
    },
    RatingHeaderCounter: {
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        fontSize: 14,
        marginTop: -3,
        color: '#A7AEC1'
    },
    Divider: {
        height: 30
    },
    BoxesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15
    },
    starContainerStyle: {
        width: 85,
        justifyContent: 'space-around',
        marginTop: 5
    },
    RatingBox1: {
        height: 180,
        width: '48%',
        marginTop: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: Colors.border,
        gap: 5
    },
    RatingBox2: {
        height: 180,
        width: '48%',
        marginTop: 20,
        alignItems: 'flex-end',
        borderRadius: 10,
        justifyContent: 'space-between',
    },
    RatingBoxDes: {
        fontSize: 13,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: Colors.black
    },
    RatingBoxTitle: {
        fontSize: 15,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.black
    },
    RateContainer: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        marginTop: -2
    },
    RateCount: {
        fontSize: 13,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        marginTop: -3
    },
    Slider: {
        width: '68%',
        height: 3,
        backgroundColor: '#D9D9D9',
        marginTop: 2,
        marginLeft: 3,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'flex-end'
    },
    sliderContain: {
        height: 3,
        backgroundColor: Colors.primary,
        borderRadius: 5
    },
    SliderCount: {
        fontSize: 13,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        marginTop: -3
    },
    RowReverse: {
        flexDirection: 'row-reverse',
        alignItems: 'center',
        gap: 5
    }
})