import {View, Text, Image} from 'react-native';
import React from 'react';
import RnModal from 'react-native-modal';
import {LogOutImg} from 'assets/images';
import Button from 'components/Button';
import AuthSlice from 'store/auth';
import {useAppDispatch} from 'store/store';
import {useNavigation} from '@react-navigation/native';
import AppSlice from 'store/app';
import AsyncStorage from '@react-native-async-storage/async-storage';
import GeneralSlice from 'store/general';
import {styles} from '../style';
import GeneralThunks from 'store/general/thunks';

const DeleteModal = ({
  isVisible,
  setIsVisable,
  id,
}: {
  isVisible?: boolean;
  setIsVisable?: any;
  id?: number;
}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const [load, setLoad] = React.useState(false);
  return (
    <RnModal isVisible={isVisible}>
      <View style={styles.SuccessContainer}>
        <Image source={LogOutImg} style={styles.SuccessImage} />
        <Text style={styles.SuccessTitle}>متاكد من حذف تقييمك!</Text>
        <Text style={styles.SuccessSubTitle}>
          التقييمات تساعد المستخدمين فى اتخاذ قرار عمليات شراء ناجحه
        </Text>
        <View style={[styles.RowBettween, {width: '100%'}]}>
          <Button
            NotFill
            Title="البقاء"
            onPress={() => {
              setIsVisable(false);
            }}
            style={{width: '47%', height: 50}}
          />
          <Button
            load={load}
            TitleStyle={{fontSize: 10}}
            Error
            Title="حذف"
            onPress={() => {
              setLoad(true);
              dispatch(GeneralThunks.doDeleteRating(id)).then((res: any) => {
                setLoad(false);
                if (res?.payload?.status == 1) {
                  dispatch(GeneralThunks.doGetAllRatings()).then(() => {
                    setIsVisable(false);
                    setTimeout(() => {
                      dispatch(AppSlice.changeAppMessage('تم الحذف بنجاح'));
                      dispatch(AppSlice.changeAppHasError(true));
                    }, 200);
                  });
                }
              });
            }}
            style={{width: '47%', height: 50}}
          />
        </View>
      </View>
    </RnModal>
  );
};

export default DeleteModal;
