import { StyleSheet } from "react-native";
import { colors } from "../../../assets/Data/Colors";

export const styles = StyleSheet.create({
    root: {
        // 
    },

    modal: {
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 100,
        position: 'absolute',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        backgroundColor: 'white',
        // backgroundColor: colors.Background,
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold',
        padding: 20,
        paddingBottom: 0,
        color: colors.main.secondary,
    },

    optionsContainer: {
        padding: 20,
    },

    option: {
        fontSize: 16,
        letterSpacing: 1,
        fontWeight: 'bold',
        paddingVertical: 10,
        color: colors.textColor,
    },

    modalBg: {
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        position: 'absolute',
        backgroundColor: 'rgba(0, 0, 0, 0.2)'
    }
});