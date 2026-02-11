import HomeScreen from '../../screens/Home/HomeScreen';
import MusicNavigation from '../Music';
import VideoNavigation from '../Video';

import { Entypo, Fontisto, Ionicons  } from '@expo/vector-icons';

export const screens = [
    {
        key: 1,
        name: 'Home',
        component: HomeScreen,
        icon: ({size, color}) => (
            <Ionicons name="md-home" size={size} color={color} />
        )
    },
    {
        key: 2,
        name: 'Music',
        component: MusicNavigation,
        icon: ({size, color}) => (
            <Fontisto name="applemusic" size={size} color={color} />
        )
    },
    {
        key: 3,
        name: 'Video',
        component: VideoNavigation,
        icon: ({size, color}) => (
            <Entypo name="video" size={size} color={color} />
        )
    },
    // {
    //     key: 4,
    //     name: '',
    //     component: ,
    //     icon: 
    // },
];