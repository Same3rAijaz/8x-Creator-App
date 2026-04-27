/**
 * 8x Creator App — Take-Home Assignment
 * Creator Campaign Submission Flow
 *
 * Built with React Native CLI (no Expo)
 * @format
 */

import React from 'react';
import {StatusBar} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {AppNavigator} from './src/navigation/AppNavigator';
import {CampaignProvider} from './src/store/CampaignContext';

function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0F" />
      <CampaignProvider>
        <AppNavigator />
      </CampaignProvider>
    </SafeAreaProvider>
  );
}

export default App;
