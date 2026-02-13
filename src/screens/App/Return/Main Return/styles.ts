import { StyleSheet } from "react-native";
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
    BottomButtonsContainer: {
        paddingBottom: 35,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    CardsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between'
    },
    smallContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '90%',
    }
})