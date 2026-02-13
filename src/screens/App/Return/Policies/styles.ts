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
    sectionTitle: {
        textAlign: 'right',
        fontSize: 14,
        fontWeight: '500',
        fontFamily: Fonts.ArabicBold,
        color: Colors.primary,
        marginTop: 20
    },
    MainDivider: {
        height: 1,
        width: '100%',
        backgroundColor: '#F2F2F2',
        marginVertical: 15
    },
    Box: {
        borderWidth: 1,
        borderColor: '#F4F4F4',
        borderRadius: 10,
        padding: 15,
        marginTop: 15,
        width: '100%'
    },
    BoxTitle: {
        fontSize: 17,
        fontWeight: Platform.OS == 'android' ? 'normal' : '700',
        fontFamily: Fonts.ArabicBold,
        color: Colors.secBlack,
        textAlign: 'right'
    },
    BoxDescription: {
        fontSize: 13,
        fontWeight: '400',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        textAlign: 'right'
    },
    BottomConatiner: {
        marginBottom: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop:15
    },
    Fake: {
        height: 40
    }
})