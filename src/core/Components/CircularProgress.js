import React from 'react'
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

import { colors } from '../../assets/Data/Colors';

const CircularProgress = ({ animate=true }) => {
  return (
    <View 
      style={[
        styles.container, 
      ]}
    >
      <ActivityIndicator animating={animate} size={'large'} color={colors.main.primary} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height:'100%',
    display: 'flex', 
    flexDirection: 'column', 
    justifyContent: 'center'
  },
});

export default CircularProgress