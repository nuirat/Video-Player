import { Entypo } from '@expo/vector-icons';
import { View, Text, Image, Pressable } from 'react-native';

import { styles } from './FileStyles'
import { colors } from '../../../assets/Data/Colors';
import { getThumbnailText } from '../../Utils/getThumbnailText';
import { convertNumberToDuration } from '../../Utils/convertNumberToDuration';

const AudioFile = ({ file, image=false, onOptionsPress, onAudioPress, isPlaying, activeAudioFile }) => {
  
  const renderPlayPauseIcon = (isPlaying) => {
    if (isPlaying) {
      return <Entypo name="controller-paus" size={24} color={colors.main.primary} />
    }

    return <Entypo name="controller-play" size={24} color={colors.main.primary}/>
  };

  return (
    <View style={styles.file}>
      <Pressable style={styles.container} onPress={() => {
        onAudioPress();
      }}>
        <View style={styles.thumbnail}>
          { image && <Image style={styles.image} source={require('../../../assets/images/User.jpg')} />}
          
          {!image &&<Text style={styles.thumbnailText}>{
            activeAudioFile ? renderPlayPauseIcon(isPlaying) : getThumbnailText(file.filename)
          }</Text>}
        </View>
        <View style={styles.file.data}>
          <Text numberOfLines={1} style={styles.file.name}>{file.filename}</Text>
          <Text numberOfLines={1} style={styles.file.duration}>{convertNumberToDuration(file.duration)}</Text>
        </View>
      </Pressable>
      <View style={styles.file.icon}>
        <Entypo 
          name="dots-three-vertical" 
          size={20} color={colors.title}
          onPress={onOptionsPress}
        />
      </View>
    </View>
  )
}

export default AudioFile 