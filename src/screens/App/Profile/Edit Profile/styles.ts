import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15,
        alignItems: "center"
    },
    contentContainerStyle: {
        alignItems: "center",
        flexGrow: 1
    },
    RowBettween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: "100%",
        position: 'absolute',
        bottom: 45
    },
    Avatar: {
        height: 150,
        width: 150,
        borderRadius: 150,
        backgroundColor: Colors.primary,
        resizeMode: 'contain',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        marginBottom: 50,
    },
    Camera: {
        right: 15,
        zIndex: 100,
        bottom: -10,
        position: 'absolute'
    },
    Button: {
        width: '47%'
    },
    DeleteAccountButton: {
        width: '100%',
        height: 90,
        resizeMode: 'contain'
    }
})