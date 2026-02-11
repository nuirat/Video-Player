import HomeNavigation from "./Home";
import MusicNavigation from "./Music";
import VideoNavigation from "./Video";
import Player from "../screens/Modules/Music/Player";
import Folders from "../screens/Modules/Video/Folders";
import PlayList from "../screens/Modules/Music/PlayList";

export const screens = [
    {
        index: 1,
        name: 'App',
        component: HomeNavigation,
    },
    {
        index: 2,
        name: 'Music',
        component: MusicNavigation,
    },
    {
        index: 3,
        name: 'Video',
        component: VideoNavigation,
    },
    {
        index: 4,
        name: 'Player',
        component: Player,
    },
    {
        index: 5,
        name: 'PlayList',
        component: PlayList,
    },
    {
        index: 6,
        name: 'Folders',
        component: Folders,
    },
    // {
    //     index: 7,
    //     name: '',
    //     component: ,
    // },
];