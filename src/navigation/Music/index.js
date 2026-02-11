import { screens } from './Screens';
import { colors } from '../../assets/Data/Colors';

import { useNavigation } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();

const MusicNavigation = () => {

  const navigation = useNavigation();

  return (
    <Tab.Navigator 
      initialRouteName='Music List'
      screenOptions={{ 
        headerShown: false, 
        tabBarActiveTintColor: colors.main.primary,
        tabBarInactiveTintColor: colors.textColor,
        tabBarStyle: { paddingBottom: 5, paddingTop: 5 }
      }}
      >
      {screens.map((screen) => {
        return (
          <Tab.Screen 
            key={screen.key} 
            name={screen.name} 
            component={screen.component} 
            
            options={{
              tabBarIcon: screen.icon
            }} 

            // listeners={({ route }) => ({
            //   tabPress: (event) => {
            //     if (route.name === 'Home') {
            //       event.preventDefault();
            //       navigation.navigate("Home");
            //     }
            //   }
            // })}
            
          />
        )
      })}
    </Tab.Navigator>
  )
}

export default MusicNavigation