import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

const { width } = Dimensions.get('screen')

export const styles = StyleSheet.create({
    LottieContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Lottie: {
        height: 350,
        width: 350
    },
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    EmptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -70
    },
    EmptyText: {
        fontSize: 24,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        textAlign: 'center',
        width: '80%',
        marginTop: 10
    },
    CardContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
        width: '100%',
    },
    secCardContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        width: '100%',
    },
    TextContainer: {
        marginRight: 5,
        width: '85%',
    },
    TextHeaderContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
    },
    Date: {
        fontSize: 10,
        fontFamily: Fonts.ArabicMedium,
        color: Colors.dWhite,
        width: '20%',
    },
    HeadTitle: {
        fontSize: 14,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right',
    },
    Description: {
        fontSize: 12,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: Colors.dWhite,
        textAlign: 'right',
        marginTop: 5
    },
    Image: {
        width: '100%',
        height: 160,
        borderRadius: 15,
        marginTop: 10,
        resizeMode: 'contain'
    },
    FlatList: {
        marginTop: 25
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: Colors.border,
        marginVertical: 15
    },
    Footer: {
        height: 40
    },
    Modal: {
        justifyContent: 'flex-end',
    },
    ModalContainer: {
        padding: 24,
        width,
        backgroundColor: Colors.white,
        alignSelf: 'center',
        borderTopRightRadius: 25,
        borderTopLeftRadius: 25,
        alignItems: 'center',
        gap: 10,
        paddingTop:35
    },
    ModalTitle: {
        fontSize: 24,
        fontWeight: '700',
        fontFamily: Fonts.ArabicMedium,
        color: '#353A62',
        textAlign: 'center',

    },
    ModalDescription: {
        fontSize: 16,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: '#353A62',
        textAlign: 'center',
    },
    Divider: {
        height:10
    }
})