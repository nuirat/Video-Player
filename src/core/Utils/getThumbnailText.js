import { MaterialCommunityIcons } from '@expo/vector-icons';

export const getThumbnailText = ( filename ) => {
    const thumbnail = filename[0];

    // Check if the first character is an Arabic or English letter:
    if (/^[a-zA-Z\u0600-\u06FF]+$/.test(thumbnail)) {
        return thumbnail;
    } else {
        return <MaterialCommunityIcons name="music-note" size={30} color="black" />;
    }
};