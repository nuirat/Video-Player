import Folders from '../../screens/Modules/Video/Folders';
import VideoList from '../../screens/Modules/Video/VideoList';

import { Entypo , MaterialIcons  } from '@expo/vector-icons';

export const screens = [
    {
        key: 1,
        name: 'Videos',
        component: VideoList,
        icon: ({size, color}) => (
            <MaterialIcons name="video-collection" size={size} color={color} />
        )
    },
    {
        key: 2,
        name: 'Folders',
        component: Folders,
        icon: ({size, color}) => (
            <Entypo  name="folder-video" size={size} color={color} />
        )
    },
    // {
    //     key: 4,
    //     name: '',
    //     component: ,
    //     icon: 
    // },
];