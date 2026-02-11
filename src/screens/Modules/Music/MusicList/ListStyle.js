import { StyleSheet } from "react-native";
import { colors } from "../../../../assets/Data/Colors";

export const styles = StyleSheet.create({
    root: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
    },

    container:{
        paddingTop:20,
        borderRadius: 20,
        overflow: 'hidden',
        backgroundColor: 'rgba(220,220,220,0.1)'
    },

    background: {
        flex: 1,
    }, 
});