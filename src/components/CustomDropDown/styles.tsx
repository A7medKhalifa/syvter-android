import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({

    IconContainer: {
        width: 88,
        height: 56,
        borderRadius: 24,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center'
    },
    error: {
        fontFamily: Fonts.ArabicMedium,
        fontSize: 11,
        fontWeight: '400',
        color: Colors.error,
        marginBottom: 10,
        textAlign: 'center',
    },
    ReactNativeModal: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 20,
    },
    ModalContainer: {
        height: 300,
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 30,
        padding: 15
    },
    ModalText: {
        color: Colors.black,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '400',
        fontSize: 14,
    },
    Separator: {
        height: .6,
        width: '100%',
        backgroundColor: Colors.border,
        alignSelf: 'center'
    },
    DataContainer: {
        height: 50,
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row'
    },
    Circle: {
        height: 20,
        width: 20,
        borderRadius: 20,
        borderColor: Colors.primary,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    SmallCircle: {
        height: 15,
        width: 15,
        borderRadius: 12,
        backgroundColor: Colors.primary,
    },
    DropDownContainer: {
        paddingHorizontal: 8,
        height: 40,
        backgroundColor: Colors.lwhite,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row'
    },
    DropDownText: {
        fontSize: 11,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        marginTop: 2,
        marginLeft: 3
    },
    DropDownColor: {
        width: 12,
        height: 12,
        backgroundColor: Colors.green,
        borderRadius: 10,
        marginLeft: 3
    }
})