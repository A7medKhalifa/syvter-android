import { Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";

const styles = StyleSheet.create({
    tabBarStyle: {
        backgroundColor: Colors.white,
        height: 90,
        width: '100%',
        alignItems: 'center',
        bottom: 10,
        borderTopWidth: 0,
        shadowColor: "#161D2D",
        shadowOffset: { width: 0, height: 0, },
        shadowOpacity: 0,
        shadowRadius: 0,
        elevation: 0,
        paddingTop: Platform.OS == 'ios' ? 45 : 25,
        paddingHorizontal: 10,
        marginBottom: Platform.OS == 'ios' ? 0 : -10
    },
    ActiveContainer: {
        height: 48,
        marginTop: Platform.OS == 'ios' ? 40 : 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    Button: {
        width: '90%',
        height: 90,
        alignItems: 'center',
        justifyContent: 'center',
        // backgroundColor: '#f00'
    }
});

export default styles