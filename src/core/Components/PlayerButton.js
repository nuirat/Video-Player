import { AntDesign } from '@expo/vector-icons';
import { colors } from '../../assets/Data/Colors';

const PlayerButton = ({iconType, size=40, color=colors.main.secondary, onPlayerButtonPress, otherProps}) => {

  const getIconName = (type) => {
    switch (type) {
        case 'play':
            return 'pausecircle'
        case 'pause':
            return 'playcircleo'
        case 'next':
            return 'forward'
        case 'previous':
            return 'banckward'
    }
  };

  return <AntDesign onPress={onPlayerButtonPress} name={getIconName(iconType)} size={size} color={color} style={(iconType === 'pause' || iconType === 'play') && {marginHorizontal: 50} }/>
}

export default PlayerButton