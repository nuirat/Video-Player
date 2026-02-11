import { screens } from './Screens';
import { colors } from '../../assets/Data/Colors';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Tab = createBottomTabNavigator();
 
const VideoNavigation = () => {

  return (
    <Tab.Navigator 
      initialRouteName='Videos'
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
          />
        )
      })}
    </Tab.Navigator>
  )
}

export default VideoNavigation