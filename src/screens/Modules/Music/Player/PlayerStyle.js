import { StyleSheet } from "react-native";
import { colors } from "../../../../assets/Data/Colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        zIndex: 10
    },

    controllers: {
        paddingBottom: 30
    },

    audioControllers: {
        width: '100%',
        paddingTop: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },

    durationContainer: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 10
    },

    duration: {
        fontSize: 18,
        marginLeft: 3,
        fontWeight: '500',
        color: colors.gray,
        alignItems: 'flex-start',
    },

    audioName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginHorizontal: 25,
        color: colors.main.secondary,
    },

    audioCountContainer: {
        flex: 1,
        padding: 15,
        zIndex: -999,
        width: '100%',
        alignItems: "flex-end",
    },

    audioCount: {
        minWidth: 60,
        padding: 5,
        height: 27,
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
        color: colors.main.primary,

        borderRadius: 25,
        backgroundColor: 'rgba(200, 200, 200, 0.3)'
    },
});