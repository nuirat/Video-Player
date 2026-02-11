import { StyleSheet, Pressable, Text} from 'react-native';

import { colors } from '../../assets/Data/Colors';

const CustomButton = ({text, onPress, variant='contained', disabled=false, bgColor, textColor='white', marginVertical=8, width='100%', isClicked=false, align='center', fs=14, fw='600'}) => {
  return (
    <Pressable onPress={onPress} 
      disabled={disabled} 
      style={[
        styles.container, 
        styles[`container_${variant}`],
        {
          width: width,
          alignItems: align,
          borderColor: textColor,
          marginVertical: marginVertical,
        },
        bgColor ? {backgroundColor: bgColor} : {},
        isClicked ? { backgroundColor: colors.Leave } : {},
      ]}
    >
      <Text 
        style={[
          styles.text,
          styles[`text_${variant}`],
          {
            fontSize: fs,
            fontWeight: fw,
            color: textColor,
            letterSpacing: 0.75,
            lineHeight: (fs + 2),
          },
          isClicked ? { color: 'white' } : {},
        ]}
      >
        {text}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderRadius: 8,
  },

  container_contained: {
    elevation: 3,
    color: 'white',
    backgroundColor: colors.Leave,
  },
  
  container_outlined: {
    elevation: 3,
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.Leave,
    backgroundColor: 'transparent',
  },
    
  container_text: {
    width: 'auto',
    backgroundColor: 'transparent',
  },

  text_contained:{
    color: 'white'
  },

  text_outlined:{
    color: colors.Leave,
  },

  text_text:{
    color: colors.Leave,
  },
})

export default CustomButton