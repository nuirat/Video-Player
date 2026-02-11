import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';

import { styles } from './AppBarStyles';
import { IconButton } from 'react-native-paper';
import CustomLeftArrow from '../CustomLeftArrow';
import { useNavigation } from '@react-navigation/native';
import Logo from '../../../assets/images/logo.png';
import { colors } from '../../../assets/Data/Colors';

const CustomAppBar = ({ title, withBack=false, withProfile=false, withDrawer=false, externalStyle={}}) => {

  /*
    This is a replacement of the React native AppBar, we can use a (Back Button, Screen title, Profile Drawer Button and App Drawer Button)
    
    title: the Screen title. (optional) (String)
    withBack: Back to the previous screen Button. (optional) (Boolean)
    withDrawer: IconButton to control the status of the App Drawer. (optional) (Boolean)
    withProfile: IconButton to control the status of the User Profile Drawer. (optional) (Boolean)

    when there is no title gave to the component: the StaffReady Logo will shown.
  */

  const navigation = useNavigation();

  return (
    <View style={[{display: 'flex', flexDirection: 'row', justifyContent: 'center', backgroundColor: colors.Background}, externalStyle]}>
      <View style={[styles.root, {}]}>
        {!withBack && !withDrawer && <Text style={styles.Back}>{' '.repeat(title && (title.length - 3))}</Text>} 

        {withBack && <Pressable style={[styles.BackContainer, {}]} 
          onPress={() => {
            navigation.goBack();
          }}
        >
          <View style={{marginTop: -6}}><CustomLeftArrow fontSize={28} /></View>
          <Text style={[styles.Back, {}]}>Back</Text>
        </Pressable>}

        {withDrawer && <IconButton
          icon='menu'
          size={30} 
          onPress={() => {
            navigation.toggleDrawer();
          }}
        />}

        {title && <Text style={[styles.Title, {}]}>{ title }</Text>}
        {/* {!title && <Image source={Logo} style={[styles.logo, {}]} resizeMode='contain' />} */}
  
        {withProfile && <IconButton 
          icon='account' 
          mode='outlined' 
          onPress={() => {
            navigation.toggleDrawer();
          }}
        />}

        {!withProfile && <Text style={styles.Back}>{' '.repeat(title && (title.length - 3))}</Text>}
      </View>
    </View>
  )
}

export default CustomAppBar