import {View, Text, Linking} from 'react-native';
import React from 'react';
import ReactNativeModal from 'react-native-modal';
import {styles} from '../styles';
import {Bill} from 'assets/svgs';
import Button from 'components/Button';
import messaging from '@react-native-firebase/messaging';

const PopUpNotification = () => {
  const [permissionGranted, setPermissionGranted] = React.useState(true);

  const checkPermission = async () => {
    const authStatus = await messaging().hasPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Notification permission enabled');
      setPermissionGranted(true);
    } else {
      console.log('Notification permission disabled');
      setPermissionGranted(false);
    }
  };

  React.useEffect(() => {
    checkPermission();
  }, []);
  return (
    <ReactNativeModal isVisible={!permissionGranted} style={styles.Modal}>
      <View style={styles.ModalContainer}>
        <Bill />
        <Text style={styles.ModalTitle}>تابع حالة طلباتك!</Text>
        <Text style={styles.ModalDescription}>
          فعل التنبيهات ليصلك كل تحديث يخص طلباتك..
        </Text>
        <View style={styles.Divider} />
        <Button
          NotFill
          Title="لاحقًا"
          onPress={() => setPermissionGranted(true)}
        />
        <Button
          Title="تفعيل التنبيهات"
          onPress={() => Linking.openSettings()}
        />
      </View>
    </ReactNativeModal>
  );
};

export default PopUpNotification;
