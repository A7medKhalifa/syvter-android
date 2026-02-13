import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import RnModal from 'react-native-modal';
import {styles} from '../styles';
import Button from 'components/Button';
import GeneralSlice from 'store/general';
import {useAppDispatch} from 'store/store';
import {useNavigation} from '@react-navigation/native';
import {Close} from 'assets/svgs';
import {Colors} from 'theme/colors';

const PopUpModal = ({
  isVisible,
  setIsVisable,
  data,
}: {
  isVisible?: boolean;
  setIsVisable?: any;
  data?: any;
}) => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  return (
    <RnModal isVisible={isVisible}>
      <View style={styles.SuccessContainer}>
        <TouchableOpacity
          onPress={() => {
            dispatch(GeneralSlice.changeBack(true));
            setIsVisable(false);
          }}
          style={styles.CloseButton}>
          <Close width={30} height={30} stroke={Colors.secBlack} />
        </TouchableOpacity>

        <Image source={{uri: data?.image}} style={styles.SuccessImage} />
        <Text style={styles.SuccessTitle}>{data?.title}</Text>
        <Text style={styles.SuccessSubTitle}>{data?.description}</Text>
        <Button
          Title="تصفح المنتجات"
          onPress={() => {
            navigation.navigate('CategoriesData', {id: data?.category_id});
            dispatch(GeneralSlice.changeBack(true));
            setIsVisable(false);
          }}
          style={{width: '100%'}}
        />
      </View>
    </RnModal>
  );
};

export default PopUpModal;
