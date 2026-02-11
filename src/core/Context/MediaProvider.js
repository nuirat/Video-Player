import { Alert } from 'react-native';
import React, { useEffect, useState } from 'react';
import * as MediaLibrary from 'expo-media-library';

export const MediaContext = React.createContext(null);

const MediaProvider = (props) => {

    const [state, setState] = useState({
        audioFiles: [],
        totalAudioCount: 0,
        permissionError: false,
        
        playbackObj: null,
        currentAudio: {},
        soundObj: null,
        
        isPlaying: false,

        currentAudioIndex: 0,
        playbackPosition: null,
        playbackDuration: null,
    })

    const GetAudioFiles = async () => {
        let media = await MediaLibrary.getAssetsAsync({
            mediaType: 'audio'
        });
        
        media = await MediaLibrary.getAssetsAsync({
            mediaType: 'audio',
            first: media.totalCount
        });

        setState((prevState) => ({
            ...prevState,
            audioFiles: media.assets,
            totalAudioCount: media.totalCount,
        }));
    };

    const PermissionAlert = () => {
        Alert.alert(
            "Permission Required", 
            "This app needs to read audio files!",
            [
                {
                    text: "I'm Ready",
                    onPress: () => {
                        getPermissions();
                    }
                },
                {
                    text: "Cancel",
                    onPress: () => {
                        PermissionAlert();
                    }
                },
            ]
        );
    };

    const getPermissions = async () => {

        // Permissions:  {"canAskAgain": true, "expires": "never", "granted": false, "status": "undetermined"}

        const permissions = await MediaLibrary.getPermissionsAsync();
        
        if (permissions.granted) {
            // we can get all the MP3 files.
            GetAudioFiles();
        }

        if (!permissions.granted && permissions.canAskAgain) {
            const {status, canAskAgain} = await MediaLibrary.requestPermissionsAsync();
            if (status === 'denied' && canAskAgain) {
                // display alert that user must allow this permission to work this app. 
                PermissionAlert();
            }
            
            if (status === 'granted') {
                // we can get all the MP3 files. 
                GetAudioFiles();
            }
            
            if (status === 'denied' && !canAskAgain) {
                // display error to user. 
                setState((prevState) => ({
                    ...prevState,
                    permissionError: true
                }));
            }
        }
    };

    useEffect(() => {
        getPermissions();
    })

    const handleUpdateState = (prevState, newState) => {
        setState({...prevState, ...newState})
    }

    const {audioFiles, playbackObj, soundObj, currentAudio, isPlaying, totalAudioCount, currentAudioIndex, playbackPosition, playbackDuration } = state;

    return (
        <MediaContext.Provider value={{
            soundObj: soundObj, 
            isPlaying: isPlaying,
            audioFiles: audioFiles, 
            playbackObj: playbackObj, 
            currentAudio: currentAudio, 
            totalAudioCount: totalAudioCount,
            playbackDuration: playbackDuration,
            playbackPosition: playbackPosition,
            currentAudioIndex: currentAudioIndex,
            handleUpdateState: handleUpdateState
        }}>
            {props.children}
        </MediaContext.Provider>
    )
}

export default MediaProvider