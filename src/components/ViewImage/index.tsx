import {View, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {Close} from 'assets/svgs';
import DeviceInfo from 'react-native-device-info';
import FastImage from 'react-native-fast-image';
import {SafeAreaView} from 'react-native-safe-area-context';
import ReactNativeModal from 'react-native-modal';

const ViewImage = ({
  link,
  setIsVisible,
  isVisible,
}: {
  link?: any;
  setIsVisible?: any;
  isVisible?: boolean;
}) => {
  const hasNotch = DeviceInfo.hasNotch();

  return (
    <ReactNativeModal
      isVisible={isVisible}
      onBackButtonPress={() => setIsVisible(false)}
      style={{margin: 0}}>
      <SafeAreaView edges={['top']} />
      <View style={styles.Container}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setIsVisible(false);
          }}
          style={styles.CloseButton}>
          <Close stroke="#fff" height={30} width={30} />
        </TouchableOpacity>
        <FastImage
          resizeMode="contain"
          style={styles.Img}
          source={{uri: link}}
        />
      </View>
    </ReactNativeModal>
  );
};

export default ViewImage;
