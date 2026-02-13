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
    RatingText: {
        marginVertical: 25
    },
    MediaButtonTextSuccess: {
        fontSize: 8,
        fontWeight: Platform.OS == 'android' ? 'normal' : '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#25BD5D',
    },
    MediaButtonContainer: {
        height: 210,
        width: '48%',
        borderWidth: 1,
        borderRadius: 8,
        alignItems: 'flex-end',
        padding: 15,
        justifyContent: 'center',
    },
    MediaButtonText2: {
        fontSize: 8,
        fontWeight: Platform.OS == 'android' ? 'normal' : '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#BDBDBD',
    },
    MediaButtonText: {
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: '#2B2F4E',
        marginTop: 20,
        marginBottom: 10
    },
    ReelsCondetion: {
        fontSize: 13,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#9C9C9C',
        textAlign: 'right',
        marginTop: 20
    },
    fakeRight: {
        width: '50%',
        height: 60,
        position: 'absolute',
        zIndex: 100,
        right: 0,
        top: 25
    },
    fakeLeft: {
        width: '50%',
        height: 60,
        position: 'absolute',
        zIndex: 100,
        top: 25,
        left: 0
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
    BottomButtonsContainer: {
        paddingBottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    MainDivider: {
        height: 1,
        width: '100%',
        backgroundColor: '#F2F2F2',
        marginVertical: 15
    },
    StarsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        alignSelf: 'flex-end',
        marginTop: 40
    },
    input: {
        width: '100%',
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 15,
        height: 200,
        padding: 15,
        marginTop: 25,
        textAlign: 'right',
        paddingVertical: 25,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '500',
        color: Colors.secBlack,
        textAlignVertical: 'top'
    },
    RatingImage: {
        width: 100,
        height: 100,
        borderRadius: 5,
        marginBottom: 25,
        backgroundColor: '#FAFAFA'
    },
    imageStyle: {
        borderRadius: 10,
        resizeMode: 'contain'
    },
    CloseButton: {
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: Colors.primary,
        height: 25,
        width: 25,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100
    },
    Count: {
        fontSize: 12,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        textAlign: 'left',
        marginBottom: 25,
        marginTop: 7,
        color: Colors.primary
    },
    RowBettwen2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 40
        // marginBottom: -5,
    },
    FileName: {
        fontSize: 9,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        marginTop: 4,
        textAlign: 'right',
        marginRight: -4,
        width: '75%',
    },
    CloseModal: {
        height: 25,
        width: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: -10,
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 10,
        marginTop: 15,
    },
})