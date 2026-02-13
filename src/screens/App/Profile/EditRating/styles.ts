import { Dimensions, Platform, StyleSheet } from "react-native";
import { Colors } from "theme/colors";
import Fonts from "theme/fonsFamily";

export const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: Colors.white,
        paddingHorizontal: 20,
        paddingTop: 15
    },
    Count: {
        fontSize: 12,
        fontWeight: '500',
        fontFamily: Fonts.ArabicMedium,
        textAlign: 'left',
        marginBottom: 25,
        marginTop: 7,
        color: Colors.primary
    },
    imageStyle: {
        borderRadius: 10,
        resizeMode: 'contain'
    },
    CloseButton: {
        position: 'absolute',
        top: 0,
        left: 0,
        backgroundColor: Colors.primary,
        height: 25,
        width: 25,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100
    },
    StarsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        alignSelf: 'flex-end',
        marginTop: 40
    },
    input: {
        width: '100%',
        borderColor: Colors.border,
        borderWidth: 1,
        borderRadius: 15,
        height: 200,
        padding: 15,
        marginTop: 25,
        textAlign: 'right',
        paddingVertical: 25,
        fontFamily: Fonts.ArabicMedium,
        fontWeight: '500',
        color: Colors.secBlack,
        textAlignVertical: 'top'
    },
    RatingImage: {
        width: 100,
        height: 100,
        borderRadius: 5,
        marginBottom: 25,
        backgroundColor: '#FAFAFA'
    },
    BottomButtonsContainer: {
        paddingBottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
})