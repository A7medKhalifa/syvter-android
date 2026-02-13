import {View, Text, Share, Platform} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import FastImage from 'react-native-fast-image';
import {ShareImg, ShareTop} from 'assets/images';
import Button from 'components/Button';
import {Alert} from 'react-native';
import GeneralThunks from 'store/general/thunks';
import {useAppDispatch} from 'store/store';

const ShareCard = () => {
  const dispatch = useAppDispatch();
  return (
    <View style={styles.ShareContainer}>
      <FastImage source={ShareImg} style={styles.ShareImage} />
      <FastImage source={ShareTop} style={styles.ShareTopImage}>
        <Text style={styles.ShareNumber}>25</Text>
      </FastImage>
      <Text style={styles.ShareText}>
        شارك التطبيق مع أصدقائك واحصل على 25 نقطة مجانًا !
      </Text>
      <Button
        TitleStyle={styles.ShareButtonText}
        style={styles.ShareButton}
        Title="اضغط للمشاركة"
        onPress={async () => {
          try {
            const result = await Share.share({
              message: 'Share Syvter App',
              url:
                Platform.OS === 'ios'
                  ? 'https://apps.apple.com/eg/app/syvter-%D8%B3%D9%8A%D9%81%D8%AA%D8%B1/id6479172516'
                  : 'ds',
            });
            if (result.action === Share.sharedAction) {
              dispatch(GeneralThunks.doShareApp());
            } else if (result.action === Share.dismissedAction) {
            }
          } catch (error: any) {
            Alert.alert(error.message);
          }
        }}
      />
    </View>
  );
};

export default ShareCard;
