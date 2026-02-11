import LottieView from 'lottie-react-native';
import { View,StyleSheet } from 'react-native';

const Splash = ({setIsLoading}) => {
  return (
    <View style={styles.root}>
      <LottieView
      autoPlay
      loop={true}
      resizeMode='contain'
      source={require('./src/assets/Data/lottie/music.json')} 
      />
      <View style={styles.container}>
        <LottieView
        autoPlay
        loop={false}
        resizeMode='contain'
        onAnimationFinish={() => {setIsLoading(false)}}
        source={require('./src/assets/Data/lottie/loading.json')} 
        />
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  container: {
    flex: 1,
    marginTop: 600,
  }
});

export default Splash