import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../assets/Data/Colors';


const CustomRightArrow = ({ fontSize=28, rotate=0, arrowColor=colors.textColor }) => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 8 }}>
        <Text style={{ color: arrowColor, fontSize: fontSize, transform: [{ rotate: `${rotate}deg` }] }}>{'>'}</Text>
      </View>
    );
};

export default CustomRightArrow