import { Dimensions, Platform, StyleSheet } from "react-native";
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
        fontSize: 20,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right',
        marginVertical: 10,
        marginBottom: 15
    },
    containerStyle: {
        width: 200,
        height: 200,
        marginBottom:100
    },
    layout2: {
        height: 270,
        width: width * .9,
        borderRadius: 18,
        zIndex: 100,
    },
    columnWrapperStyle:{
        justifyContent: 'space-between',
        flexDirection:'row-reverse'
    }
})