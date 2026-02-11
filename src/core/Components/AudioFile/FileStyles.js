import { StyleSheet } from "react-native";
import { colors } from "../../../assets/Data/Colors";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',

    },

    image: {
        width: 40,
        height: 40,
        borderRadius: 50
    },

    thumbnail: {
        width: 40,
        height: 40,
        borderWidth: 1,
        marginRight: 15,
        borderRadius: 50,
        borderColor: 'black',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(200,200,200,0.3)',
    },

    thumbnailText: {
        fontSize: 25,
        fontWeight: '400',
    },

    file: {
        height: 50,
        width: '100%',
        borderRadius: 25,
        marginBottom: 20,
        alignSelf: 'center',
        paddingLeft: '2.5%',
        paddingRight: '2.5%',
        
        display:'flex',
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(200,200,200,0.1)',

        data : {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
        },

        duration: {
            fontSize: 14,
            marginLeft: 3,
            fontWeight: '500',
            color: colors.gray,
            alignItems: 'flex-start',
        },
        
        icon: {
            padding: 10,
            paddingRight: 3,
        },
        
        name: {
            width: 280,
            fontSize: 18,
            fontWeight: '500',
            overflow: 'hidden',
            alignItems: 'flex-start',
        },
    }, 

});