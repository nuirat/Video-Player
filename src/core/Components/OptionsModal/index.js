import { styles } from './OptionsModalStyles';
import { Modal, View, Text, Pressable } from 'react-native';

const OptionsModal = ({open, audioFile, onClose, onPlayPress, OnAddToPlayListPress }) => {

  const {
    filename, 
    // id, uri, mediaType
  } = audioFile;

  return (
    <Modal animationType='fade' transparent visible={open} style={styles.root}>
        <View style={styles.modal}>
            <Text numberOfLines={1} style={styles.title}>{filename}</Text>
            <View style={styles.optionsContainer}>
                <Pressable onPress={onPlayPress}>
                  <Text style={styles.option}>Play</Text>
                </Pressable>
                <Pressable onPress={OnAddToPlayListPress}>
                  <Text style={styles.option}>Add to PlayList</Text>
                </Pressable>
                
            </View>
        </View>
        <Pressable onPress={onClose}>
            <View style={styles.modalBg} />
        </Pressable>
    </Modal>
  )
}

export default OptionsModal