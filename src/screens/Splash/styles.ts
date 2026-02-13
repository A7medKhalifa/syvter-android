import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.primary,
                paddingHorizontal: 20,
        alignItems: "center",
        justifyContent: 'center'
    },
    Logo: {
        height: 220,
        width: 250,
        resizeMode: 'contain'
    }
})