import {Modal, Text, View} from 'react-native';
import React, {ReactNode} from 'react';
import {styles} from './styles';
import {useNetInfo} from '@react-native-community/netinfo';
import RnRestart from 'react-native-restart';
import {NoInternet} from 'assets/svgs';
import Button from 'components/Button';
type Props = {
  children: ReactNode;
};

const LostConnectionScreen = ({children}: Props) => {
  const {isInternetReachable, details} = useNetInfo();
  if (!details) return null;
  return (
    <>
      <Modal visible={!isInternetReachable} style={styles.container}>
        <View style={styles.container}>
          <NoInternet />
          {/* <Button
                        Title='إعادة التحميل'
                        onPress={() => {
                            setTimeout(() => {
                                RnRestart.Restart()
                            }, 1000);
                        }}
                        style={{ width: '90%',marginTop:30 }}
                    /> */}
        </View>
      </Modal>
      {children}
    </>
  );
};

export default LostConnectionScreen;
