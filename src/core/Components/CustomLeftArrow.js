import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../assets/Data/Colors';

const CustomLeftArrow = ({ fontSize=28, arrowColor=colors.textColor }) => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', marginLeft: 8 }}>
        <Text style={{ color: arrowColor, fontSize: fontSize }}>{'<'}</Text>
      </View>
    );
};

export default CustomLeftArrow