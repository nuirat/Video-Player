import React, { useState } from "react";
import { Snackbar, Portal } from "react-native-paper";

export const useSnackbar = () => {

    const [message, setMessage] = useState("");
    const [visible, setVisible] = useState(false);
    const [bgColor, setBgColor] = useState("");
    const [severity, setSeverity] = useState("info");

    const showSnackbar = (message, severity = "info") => {
        setVisible(true);
        setMessage(message);
        setSeverity(severity);
        
        if(severity === "info"){
            setBgColor('#2196F3')
        }else if(severity === "success"){
            setBgColor('#4CAF50')
        }else if(severity === "warning"){
            setBgColor('#ff9800')
        }else if(severity === "error"){
            setBgColor('#F44336')
        }
    };


    const onDismissSnackBar = () => setVisible(false);

    const SnackbarComponent = () => (
        <Portal>
            <Snackbar
                duration={2000}
                visible={visible}
                rippleColor={bgColor}
                onDismiss={onDismissSnackBar}

                style={[
                    bgColor ? {backgroundColor : bgColor} : {}
                ]}

                action={{
                  label: 'X',
                  onPress: () => {onDismissSnackBar},
                }}
            >
                {message}
            </Snackbar>
        </Portal>
    );

    return {
        showSnackbar,
        SnackbarComponent,
    };
};
