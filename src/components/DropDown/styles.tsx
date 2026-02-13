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
    InputStyle: {
        width: '100%',
        minHeight: 55,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: Colors.border,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingHorizontal: 10,
        marginBottom: 20,
        backgroundColor: Colors.white,
        flexDirection: 'row'
    },
    Value: {
        fontFamily: Fonts.ArabicMedium,
        fontSize: 14,
        fontWeight: '400',
        marginRight:5,
        maxWidth: '90%',
        marginTop:-5
    },
    error: {
        fontFamily: Fonts.ArabicMedium,
        fontSize: 11,
        fontWeight: '400',
        color: Colors.error,
        marginBottom: 10,
        textAlign: 'right',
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
        fontSize: 14
    },
    Separator: {
        height: .4,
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
})