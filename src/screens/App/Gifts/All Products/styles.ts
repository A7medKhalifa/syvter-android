import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    FlatListContainer: {
        direction: 'rtl',
        marginTop: 18,
        flexGrow: 0,
        marginBottom: 20
    },
    columnWrapperStyle: {
        justifyContent: 'space-between',
        marginBottom: 13
    },
    Card: {
        width: '48%',
        borderWidth: 1,
        borderColor: Colors.primary
    },
})