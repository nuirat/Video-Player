import Player from "../../screens/Modules/Music/Player";
import MusicList from "../../screens/Modules/Music/MusicList";
import PlayList from "../../screens/Modules/Music/PlayList";
// import HomeScreen from "../../../Home/HomeScreen";

import { FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export const screens = [
    {
        key: 1,
        name: 'Music List',
        component: MusicList,
        icon: ({size, color}) => (
            <FontAwesome5 name="headset" size={size} color={color} />
        )
    },
    {
        key: 2,
        name: 'Player',
        component: Player,
        icon: ({size, color}) => (
            <FontAwesome5 name="compact-disc" size={size} color={color} />
        )
    },
    {
        key: 3,
        name: 'PlayList',
        component: PlayList,
        icon: ({size, color}) => (
            <MaterialIcons name="my-library-music" size={size} color={color} />
        )
    },
    // {
    //     key: 4,
    //     name: 'Home',
    //     component: HomeScreen,
    //     icon: ({size, color}) => (
    //         <Ionicons name="md-home" size={size} color={color} />
    //     )
    // },
    // {
    //     key: 5,
    //     name: '',
    //     component: ,
    //     icon: 
    // },
];