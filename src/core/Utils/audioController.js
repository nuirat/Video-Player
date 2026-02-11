//  Play audio:
export const Play = async (playbackObj, uri) => {
    try {
        return await playbackObj.loadAsync({uri}, {shouldPlay: true});
    } catch (error) {
        console.log(error)
    }
};

//  Pause audio:
export const Pause = async (playbackObj) => {
    try {
        return await playbackObj.setStatusAsync({shouldPlay: false});
    } catch (error) {
        console.log(error)
    }
};

//  Resume audio:
export const Resume = async (playbackObj) => {
    try {
        return await playbackObj.playAsync();
    } catch (error) {
        console.log(error)
    }
};

//  Select another audio:
export const PlayNext = async (playbackObj, uri) => {
    try {
        await playbackObj.stopAsync();
        await playbackObj.unloadAsync();
        return await Play(playbackObj, uri);
    } catch (error) {
        console.log(error)
    }
};