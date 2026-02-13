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
    FlatList: {
        marginTop: 25
    },
    EmptyContainer: {
        height: '75%',
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    EmptyTitle: {
        fontSize: 20,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.black,
        textAlign: 'center',
        marginVertical: 5
    },
    EmptySubTitle: {
        fontSize: 15,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.dWhite,
        textAlign: 'center',
    },
    columnWrapperStyle:{
        justifyContent: 'space-between',
        flexDirection:'row-reverse'
    }
})