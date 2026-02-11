import { Image, View, ScrollView, useWindowDimensions, StatusBar } from 'react-native';
// import { useNavigation } from '@react-navigation/native';

import { styles } from './HomeStyle';
import CustomAppBar from '../../core/Components/CustomAppBar';
import { colors } from '../../assets/Data/Colors';

// import newVideo from '../../assets/images/icons/new-video.png';
// import ClickableArea from '../../core/Components/ClickableArea';
// import newMusic from '../../assets/images/icons/new-record.png';

const HomeScreen = () => {

  // const navigation = useNavigation();
  const {width, height} = useWindowDimensions();

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.Background} />
      <CustomAppBar title='Home'/>
      <ScrollView style={[styles.container, {width: width, height: height}]}>
        {/*  */}
      </ScrollView>
      {/* <View style={styles.NewDataRow}>
        <ClickableArea 
          width='40%' 
          component={<Image source={newMusic} style={{width: 50, height: 50}} />}
          onPress={() => {
            navigation.navigate('New Music');
          }}
        />

        <ClickableArea 
          width='40%' 
          component={<Image source={newVideo} style={{width: 75, height: 75}} />}
          onPress={() => {
            navigation.navigate('New Video');
          }}
        />
      </View> */}
    </View>
  )
};

export default HomeScreen