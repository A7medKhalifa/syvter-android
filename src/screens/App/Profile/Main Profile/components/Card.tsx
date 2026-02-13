import {View, Text, TouchableOpacity, Linking, Platform} from 'react-native';
import React from 'react';
import {Chevron2} from 'assets/svgs';
import {styles} from '../styles';
import LogOutModal from './LogOutModal';
import {useNavigation} from '@react-navigation/native';
import {useAppDispatch} from 'store/store';
import GeneralThunks from 'store/general/thunks';

const Card = ({item}: {item?: any}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const [log, setLog] = React.useState(false);
  return (
    <>
      <LogOutModal isVisible={log} setIsVisable={setLog} />
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={
          item?.Title == 'ما هو التقييم الذي يستحقه التطبيق'
            ? () => {
                Linking.openURL(
                  Platform.OS === 'ios'
                    ? 'https://apps.apple.com/eg/app/syvter-%D8%B3%D9%8A%D9%81%D8%AA%D8%B1/id6479172516'
                    : 'ds',
                );
                dispatch(GeneralThunks.doRateAppInStore());
              }
            : item?.Title == 'الاشعارات'
            ? item?.nav
            : () => {
                item?.Title == 'تسجيل الخروج'
                  ? setLog(true)
                  : item?.Title == 'طلباتي'
                  ? navigation.navigate(item?.nav, {type: null})
                  : navigation.navigate(item?.nav);
              }
        }
        style={styles.RowBettween}>
        <Chevron2 style={styles.Chevron} />
        <View style={styles.RowEnd}>
          <Text
            style={
              item?.Title == 'تسجيل الخروج'
                ? styles.CartTextError
                : styles.CartText
            }>
            {item?.Title}
          </Text>
          {item?.Icon}
        </View>
      </TouchableOpacity>
    </>
  );
};

export default Card;
