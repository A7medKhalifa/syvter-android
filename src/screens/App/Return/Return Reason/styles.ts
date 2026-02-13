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
    section2Title: {
        textAlign: 'right',
        fontSize: 14,
        fontWeight: '400',
        fontFamily: Fonts.ArabicBold,
        color: '#81818A',
        marginTop: 30
    },
    ReasonTitle: {
        fontFamily: Fonts.ArabicMedium,
        color: Colors.secBlack,
        fontWeight: '500',
        marginRight: 8,
        marginTop: -5
    },
    RowEnd: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-end',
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
        marginBottom: 25,
        textAlignVertical: 'top'
    },
})