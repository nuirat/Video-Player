import { Audio } from 'expo-av';
import { styles } from './ListStyle';
import { 
  ScrollView, View,
  // ImageBackground 
  } from 'react-native';
import React, { useContext, useState } from 'react';

import { useNavigation } from '@react-navigation/native';
import AudioFile from '../../../../core/Components/AudioFile'
import OptionsModal from '../../../../core/Components/OptionsModal';
import CustomAppBar from '../../../../core/Components/CustomAppBar';
import { MediaContext } from '../../../../core/Context/MediaProvider';
import { Pause, Play, PlayNext, Resume } from '../../../../core/Utils/audioController';

const MusicList = () => { 

  const [state, setState] = useState({
    open: false,
    isLoading: true,

    audioFileData: {},
  });

  const navigation = useNavigation();
  const mediaContext = useContext(MediaContext);

  const onPlaybackStatusUpdate = async (playbackStatus) => {

    // {
    //   "androidImplementation": "SimpleExoPlayer",
    //   "audioPan": 0,
    //   "didJustFinish": false,
    //   "durationMillis": 341304,
    //   "isBuffering": false,
    //   "isLoaded": true,
    //   "isLooping": false,
    //   "isMuted": false,
    //   "isPlaying": true,
    //   "playableDurationMillis": 104784,
    //   "positionMillis": 12611,
    //   "progressUpdateIntervalMillis": 500,
    //   "rate": 1,
    //   "shouldCorrectPitch": false,
    //   "shouldPlay": true,
    //   "uri": "/storage/emulated/0/Share Me/MP3/--‍☠️ One Piece",
    //   "volume": 1
    // }

    if (playbackStatus.isLoaded && playbackStatus.isPlaying) {
      mediaContext.handleUpdateState(MediaContext, {
        playbackPosition: playbackStatus.positionMillis,
        playbackDuration: playbackStatus.durationMillis,
      })
    }
    
    if (playbackStatus.durationMillis) {
      // mediaContext.handleUpdateState(MediaContext, {
        
      // })
    }
  }

  const handleAudioPress = async (audio) => {

  const { audioFiles, playbackObj, soundObj, currentAudio, handleUpdateState } = mediaContext;

    // Play audio for the first time:
    if (soundObj === null) {
      const playbackObj = new Audio.Sound
      const status = await Play(playbackObj, audio.uri);
      const index = audioFiles.indexOf(audio);
      return handleUpdateState(mediaContext, {
        currentAudioIndex: index,
        playbackObj: playbackObj,
        currentAudio: audio,
        soundObj: status,
        isPlaying: true,
      });

      // return playbackObj.setOnPlaybackStatusUpdate(onPlaybackStatusUpdate);
    }

    // Pause audio: 
    if (soundObj.isLoaded && soundObj.isPlaying && currentAudio.id === audio.id) {
      const status = await Pause(playbackObj);

      return handleUpdateState(mediaContext, {
        soundObj: status,
        isPlaying: false,
      });
    }
    
    // resume audio: 
    if (soundObj.isLoaded && !soundObj.isPlaying && currentAudio.id === audio.id) {
      const status = await Resume(playbackObj);

      return handleUpdateState(mediaContext, {
        soundObj: status,
        isPlaying: true,
      });
    }
    
    // select another audio: 
    if (soundObj.isLoaded && currentAudio.id !== audio.id) {
      const status = await PlayNext(playbackObj, audio.uri);

      return handleUpdateState(mediaContext, {
        currentAudio: audio,
        soundObj: status,
        isPlaying: true,
      });
    }
  }

  return (
    // <ImageBackground style={styles.background} source={require('../../../../assets/images/background.jpg')}>
      <View style={styles.root}>
        <CustomAppBar title={'Music List'} />
        <ScrollView style={styles.container}>
          {mediaContext.audioFiles.map((file) => (
            <AudioFile 
              file={file}
              key={file.id} 
              isPlaying={mediaContext.isPlaying}
              activeAudioFile={mediaContext.currentAudio.id === file.id} 
              onAudioPress={() => {
                handleAudioPress(file);
              }}

              onOptionsPress={() => {
                setState((prevState) => ({
                  ...prevState,
                  open: true,
                  audioFileData: file,
                }));
              }} 
            />
          ))}
        </ScrollView>
        <OptionsModal 
          open={state.open} 
          audioFile={state.audioFileData} 
          onPlayPress={() => {
            handleAudioPress(state.audioFileData);
          }}
          OnAddToPlayListPress={() => {}} 

          onClose={() => {
            setState((prevState) => ({
              ...prevState,
              open: false,
            }));
          }}
        />
      </View>
    // </ImageBackground>
  )
};

export default MusicList