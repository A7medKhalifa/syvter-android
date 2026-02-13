import { StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    video: {
        height: '90%',
        width: '100%',
        borderRadius: 10,
        overflow: 'hidden',
        alignSelf: 'center',
        marginTop: 25
    },
    timeText: {
        fontWeight: '500',
        color: Colors.primary,
        fontFamily: Fonts.ArabicMedium,
    },
    bottomView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        alignSelf: 'center',
        marginBottom: 15,
    },
    trimmerText: {
        color: 'green',
        fontWeight: 'bold',
        marginHorizontal: 16,
        alignSelf: 'center',
        textAlign: 'center',
        marginBottom: 8,
    },
    ButtonsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 20,
    },
    playButton: {
        height: 50,
        width: 50,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 50,
        alignSelf: 'center',
        marginTop: -20
    }
});