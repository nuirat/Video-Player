import React, { useContext, useState } from 'react';
import { styles } from './PlayerStyle';
import LottieView from 'lottie-react-native';
import Slider from '@react-native-community/slider';
import { colors } from '../../../../assets/Data/Colors';
// import { useNavigation } from '@react-navigation/native';
import { View, Text, useWindowDimensions } from 'react-native';
import PlayerButton from '../../../../core/Components/PlayerButton';
import { MediaContext } from '../../../../core/Context/MediaProvider';

const Player = ({ route }) => {

  // const navigation = useNavigation();
  const {width, height} = useWindowDimensions();
  const [iconType, setIconType] = useState('play');

  const mediaContext = useContext(MediaContext);
  const { currentAudioIndex, currentAudio, totalAudioCount, playbackPosition, playbackDuration, isPlaying } = mediaContext;

  const calculateSeeBar = () => {
    if (playbackPosition !== null && playbackDuration !== null) {
        return position / duration;
    }
    return 0
  }

  return (
    <View style={styles.container}>
      <View style={styles.audioCountContainer}>
        <Text style={styles.audioCount}>{`${currentAudioIndex + 1} / ${totalAudioCount}`}</Text>
      </View>
      <View style={{flex: 1, zIndex: -10}}>
        <LottieView
          autoPlay
          loop={true}
          style={{
            width: width, 
            marginTop: -130,
            height: height*0.5
          }}
          resizeMode='cover'
          source={require('../../../../assets/Data/lottie/flying-notes.json')} 
        />
        <LottieView
          autoPlay
          loop={true}
          style={{
            width: width, 
            marginTop: -250,
            height: height*0.5
          }}
          resizeMode='cover'
          source={require('../../../../assets/Data/lottie/music-banner.json')} 
        />
      </View>
      <View style={styles.controllers}>
        <Text numberOfLines={1} style={styles.audioName}>{currentAudio.filename}</Text>
        <View style={styles.durationContainer}>
          <Text style={styles.duration}>03:15</Text>
          <Text style={styles.duration}>17:48</Text>
        </View>
        <Slider
          minimumValue={0}
          maximumValue={100}
          value={calculateSeeBar()}
          maximumTrackTintColor="#000000"
          style={{width: width-5, height: 20}}
          minimumTrackTintColor={colors.main.primary}
        />
        <View style={styles.audioControllers}>
          <PlayerButton iconType='previous'/>
          <PlayerButton iconType={isPlaying ? 'play' : 'pause' } onPlayerButtonPress={() => {}}/>
          <PlayerButton iconType='next'/>
        </View>
      </View>
    </View>
  )
}

export default Player
