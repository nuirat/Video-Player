import { screens } from './Navigation';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <Stack.Navigator 
      initialRouteName='App' 
      screenOptions={{headerShown: false}}
    >
      {screens.map((item)=> {
        return (
          <Stack.Screen 
            key={item.index} 
            name={item.name} 
            component={item.component} 
          />
        )
      })}
    </Stack.Navigator>
  )
};

export default Navigation