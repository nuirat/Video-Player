import { StyleSheet } from "react-native";
import { colors } from "../../../assets/Data/Colors";

export const styles = StyleSheet.create({
    root: {
        height: 30,
        width: '100%',
        display: 'flex',
        marginVertical: 10,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: colors.Background
    },

    BackContainer: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
    },

    Back: {
        fontSize: 20,
        lineHeight: 24,
        marginLeft: 10,
        fontWeight: '300',
        textAlign: 'center',
        fontFamily: 'sans-serif',
    },

    Title: {
        fontSize: 24,
        lineHeight: 29,
        fontWeight: '500',
        textAlign: 'center',
        fontFamily: 'sans-serif',
        color: colors.main.primary
    },

    logo: {
        maxWidth: 200,
        maxHeight: 100,
    },
});