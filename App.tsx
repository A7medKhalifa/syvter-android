import {StatusBar} from 'react-native';
import React from 'react';
import messaging from '@react-native-firebase/messaging';
import Toast from 'react-native-toast-message';
import {
  SafeAreaProvider,
  initialWindowMetrics,
} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {Provider} from 'react-redux';
import {Store} from 'store/store';
import RootStackScreens from 'navigation';
import {RootSiblingParent} from 'react-native-root-siblings';
import {
  getToken,
  remoteMessage,
  requestPermissions,
  subscribeToTopic,
} from 'theme/HF';
import { MenuProvider } from 'react-native-popup-menu';

const App = () => {
  React.useEffect(() => {
    subscribeToTopic();
    requestPermissions();
    remoteMessage();
    getToken('');
    const unsubscribe = messaging().onMessage(async (message: any) => {
      console.error('Message', message);
    });
    return unsubscribe;
  }, []);

  return (
    <>
    <MenuProvider>
      <GestureHandlerRootView style={{flex: 1}}>
        <RootSiblingParent>
          <React.Fragment>
            <Provider store={Store().store}>
              <SafeAreaProvider initialMetrics={initialWindowMetrics}>
                <StatusBar translucent />
                <RootStackScreens />
              </SafeAreaProvider>
            </Provider>
          </React.Fragment>
        </RootSiblingParent>
      </GestureHandlerRootView>
      </MenuProvider>
    </>
  );
};

export default App;
