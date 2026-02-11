import React from 'react'
import { View, TextInput, Text, StyleSheet } from 'react-native'

import { colors } from '../../assets/Data/Colors'
import CustomRightArrow from './CustomRightArrow'

const CustomInput = ({ value, setValue, onfocus, placeholder, required=false , isPassword=false, editable=true, bgColor='transparent', textColor=colors.textColor , height=50, width, multiLine=false, dropDown=false }) => {
  return (
    <View style={[width ? {width: width} : {width: '100%'}]}>
      <View style={[
          styles.container, 
          {
            backgroundColor: bgColor
          },
        ]}>
        <TextInput 
          style={[
            styles.input, 
            {
              height: height,
              color: textColor,
            },
            multiLine && { textAlignVertical: 'top', paddingTop: 16 },
            dropDown && { width: '93%' }
          ]} 
          value={value}
          editable={editable}
          multiline={multiLine}
          onChangeText={setValue}
          onFocus={onfocus}
          placeholder={placeholder} 
          secureTextEntry={isPassword}
          placeholderTextColor={textColor}
        />

        {dropDown && <CustomRightArrow rotate={90} arrowColor={colors.gray} />}
      </View>
      {required && !value && <Text style={styles.error}>This field is required.</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 8,

    display: 'flex', 
    flexDirection: 'row',
    // justifyContent: 'space-between',

    borderWidth: 1,
    borderColor: 'transparent',
    borderRadius: 7,
    elevation: 3,
  },

  input: {
    fontSize: 18,
    width: '100%',
    fontWeight: '400', 
    paddingHorizontal: 15,
    backgroundColor: 'transparent',
  },

  error: {
    color: colors.Deleted,
    marginTop: 5,
  },
})

export default CustomInput