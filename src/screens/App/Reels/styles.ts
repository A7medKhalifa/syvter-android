import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";
const { width, height } = Dimensions.get('screen')

export const styles = StyleSheet.create({
    Container: {
        width: width,
        height: height,
    },
    videoContainer: {
        height,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    video: {
        width: width,
        height: height,
    },
    slider: {
        position: 'absolute',
        bottom: 50,
        width: '80%',
    },
    buttons: {
        position: 'absolute',
        bottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
    },
    TimeSliderContainer: {
        position: 'absolute',
        zIndex: 100,
        bottom: 25,
    },
    trackStyle: {
        height: 6,
        borderRadius: 20,
        width: width * .90,
    },
    customThumb: {
        overflow: 'hidden',
    },
    TimeSlider: {
        color: 'rgba(255, 255, 255, 0.50)',
        fontSize: 12,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        // marginLeft: width * .05,
        marginBottom: -10
    },
    ReactionContainer: {
        position: 'absolute',
        zIndex: 100,
        bottom: 225,
        gap: 4,
        right: width * .05,
        width: 50
    },
    subContainer: {
        alignItems: 'center',
        height: 70,
    },
    ReactionCounterContainer: {
        // backgroundColor: 'rgba(159, 159, 159, 0.10)',
        paddingHorizontal: 5,
        borderRadius: 5,
        paddingVertical: 3,
        marginTop: 3
    },
    ReactionCounter: {
        fontSize: 11,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        color: Colors.white,
    },
    ReactionCounter2: {
        fontSize: 11,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        color: Colors.error,
    },
    ProductContainer: {
        backgroundColor: Colors.white,
        height: 115,
        width: '95%',
        position: 'absolute',
        bottom: 85,
        zIndex: 100,
        alignSelf: 'center',
        borderRadius: 16,
        padding: 14,
        flexDirection: 'row-reverse',
    },
    Swiper: {
        height: 75,
        width: 75,
        borderRadius: 10,
        backgroundColor: '#F6F6F6',
        alignItems: 'center',
        justifyContent: 'center'
    },
    SliderImage: {
        height: 75,
        width: 75,
    },
    ProductTitle: {
        textAlign: 'right',
        color: '#353A62',
        fontSize: 15,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
    },
    ProductCountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    ProductCount: {
        justifyContent: 'center',
        height: 45
    },
    ProductCountTitle: {
        fontSize: 9.5,
        fontWeight: '400',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
        textAlign: 'right',
    },
    ProductData: {
        paddingRight: 10,
        width: '80%',
        justifyContent: 'space-between'
    },
    AddToCartContainer: {
        width: 80,
        height: 40,
        borderRadius: 40,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 3,
        paddingBottom: 2
    },
    AddedInCartContainer: {
        width: 80,
        height: 40,
        borderRadius: 40,
        backgroundColor: Colors.green,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 3,
        paddingBottom: 2
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
    },
    price: {
        fontSize: 12,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicBold,
        textDecorationLine: 'line-through',
        marginRight: 5,
        marginTop: 3
    },
    discountPrice: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        color: Colors.primary,
        fontFamily: Fonts.ArabicBold,
    },
    Pause: {
        position: 'absolute',
        zIndex: 100,
        bottom: height * .5,
        left: width * .45
    },
    CommentsContainer: {
        justifyContent: 'flex-end',
        margin: 0,
    },
    CommentsView: {
        height: 650,
        width,
        backgroundColor: Colors.white,
        alignSelf: 'center',
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        paddingHorizontal: 20,
    },
    TopComments: {
        height: 75,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottomWidth: 1.5,
        borderBottomColor: '#EEE'
    },
    CenterTopComments: {
        alignItems: 'center',
        gap: 15
    },
    CommentsCount: {
        fontSize: 13,
        fontWeight: '500',
        color: Colors.ddWhite,
        fontFamily: Fonts.ArabicMedium
    },
    SmallLine: {
        width: 60,
        height: 3,
        backgroundColor: '#E0E0E0',
    },
    description: {
        fontSize: 14,
        fontWeight: '400',
        color: '#808080',
        fontFamily: Fonts.ArabicMedium,
        textAlign: 'right',
    },
    NameContainer: {
        height: 50,
        justifyContent: 'space-around',
        alignItems: 'flex-end',
        paddingRight: 12
    },
    Date: {
        fontSize: 12,
        fontWeight: '500',
        color: Colors.dWhite,
        fontFamily: Fonts.ArabicMedium
    },
    Row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    Row2: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        height: 35,
    },
    RowBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    RowBetween2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '50%',
        alignSelf: 'flex-end',
        marginTop: 10
    },
    Name: {
        fontSize: 13,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack
    },
    Avatar: {
        height: 40,
        width: 40,
        borderRadius: 30
    },
    divider: {
        width: '100%',
        height: 1,
        marginVertical: 5
    },
    ImagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: 10,
        flexWrap: 'wrap'
    },
    RateImage: {
        height: 85,
        width: 85,
        borderRadius: 5,
        marginLeft: 10,
        marginBottom: 5,
        resizeMode: 'contain'
    },
    ActiveLike: {
        fontSize: 11,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: '#12D18E'
    },
    deActiveLike: {
        fontSize: 11,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: '#808080'
    },
    ActiveDisLike: {
        fontSize: 11,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: '#F75555'
    },
    deActiveDisLike: {
        fontSize: 11,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: '#808080'
    },
    BottomCommentsContainer: {
        height: 65,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
        // backgroundColor:Colors.lwhite,
        marginBottom: 25
    },
    InputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '80%',
        borderRadius: 18,
        paddingHorizontal: 15,
        height: '100%',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        gap: 7,
    },
    Input: {
        fontSize: 11,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        width: '88%',
        textAlign: 'right'
    },
    SendButton: {
        height: 63,
        width: 63,
        borderRadius: 63,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center'
    },
    ButtonLoading: {
        height: 53,
        width: 53,
    },
    ImagesContainer2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginTop: 10,
    },
    RatingImage: {
        width: 70,
        height: 70,
        borderRadius: 5,
        marginBottom: 5,
        backgroundColor: '#FAFAFA'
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
    closeReels: {
        position: 'absolute',
        top: 50,
        right: 20,
        // height: 25,
        // width: 25,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },
    loader: {
        height: 60,
        width: 60
    },
    EmptyCommentsContainer: {
        height: 450,
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20
    },
    EmptyComments: {
        color: '#D8D8D8',
        fontSize: 12,
        fontFamily: Fonts.ArabicBold,
        textAlign: 'center',
        fontWeight: '500'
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
    ReplayContainer: {
        width: '85%',
        alignSelf: 'flex-start',
        paddingRight: 15,
        borderRightWidth: 1.5,
        borderRightColor: '#E7E7E7',
        marginTop: 10,
        gap: 7
    },
    ReplayTitle: {
        textAlign: 'right',
        fontFamily: Fonts.ArabicBold,
        fontSize: 10,
        color: '#BFBFBF',
        fontWeight: '400'
    },
    ReplayName: {
        color: '#353A62',
        fontFamily: Fonts.ArabicBold,
        fontSize: 12,
        fontWeight: '700',
        textAlign: 'right'
    },
    LogoContainer: {
        height: 30,
        width: 30,
        borderRadius: 30 / 2,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Logo: {
        height: 20,
        width: 20
    },
    ReplayText: {
        fontSize: 12,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#808080',
        textAlign: 'right'
    },
    empty: {
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        gap: 10
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: '#353A62'
    },
    emptyText: {
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#9E9E9E',
        textAlign: 'center',
        maxWidth: '70%'
    }
})