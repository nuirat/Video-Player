import React, {useState} from 'react';
import {PaperProvider} from 'react-native-paper';
import {SafeAreaView, StyleSheet} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';

import Splash from './Splash';
import Navigation from './src/navigation';
import MediaProvider from './src/core/Context/MediaProvider';

export default function App() {

  const [isLoading, setIsLoading] = useState(true);

  return (
    <MediaProvider>
      <NavigationContainer>
        <PaperProvider>
          <SafeAreaView style={styles.root}>
            {isLoading ? <Splash setIsLoading={setIsLoading} /> : <Navigation />}
          </SafeAreaView>
        </PaperProvider>
      </NavigationContainer>
    </MediaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
});
