import { StyleSheet, Dimensions, Platform } from "react-native";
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
    BoxesTitle: {
        fontSize: 17,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right',
        marginVertical: 15,
        marginBottom: 20
    },
    containerStyle: {
        width: width * .2,
        height: width * .2,
        borderRadius: width * .2,
        marginTop:10
    },
    layout: {
        width: width * .2,
        height: width * .2,
        borderRadius: width * .2,
        marginTop:20
    },
    columnWrapperStyle: {
        justifyContent: 'space-between',
        direction: 'rtl',
        marginTop: 5
    },
    ItemContainer: {
        width: width * .2,
        paddingVertical: 10,
        paddingTop: 0,
        marginBottom: 15,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    Image: {
        width: width * .2,
        height: width * .2,
        borderRadius: width * .2,
        backgroundColor: '#F0F4FF',
        marginBottom: 5,
        resizeMode: 'contain'
    },
    ItemName: {
        textAlign: 'center',
        fontSize: 11,
        fontWeight: '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack
    },
    invisible: {
        width: width * .2
    },
    ActivityIndicator: {
        marginBottom: -20
    }
})