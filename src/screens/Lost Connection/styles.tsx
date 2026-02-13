import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";

export const styles = StyleSheet.create({
    SafeAreaView: {
        flex: 0,
        backgroundColor: Colors.white
    },
    container: {
        flex: 1,
        backgroundColor: Colors.white,
        alignItems: 'center',
        justifyContent: 'center'
    },
    Lottie: {
        height: 400,
        width: '100%',
        marginBottom: 20
    },
    Button: {
        marginTop: 50,
        width: '90%',
        alignSelf: 'center'
    }
})