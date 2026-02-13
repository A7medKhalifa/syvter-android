import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {AddressLocation, Checked, Unchecked} from 'assets/svgs';
import {styles} from './styles';
import {useAppDispatch} from 'store/store';
import AppThunks from 'store/app/thunks';
import AuthThunks from 'store/auth/thunks';

const ReturnAddressCard = ({
  selectedIndex,
  index,
  setSelectedIndex,
  item,
}: {
  selectedIndex?: number;
  index?: number;
  setSelectedIndex?: any;
  item?: any;
}) => {
  const dispatch = useAppDispatch();
  const ChangeMain = () => {
    const formdata = new FormData();

    formdata.append('_method', 'PATCH');
    formdata.append('main', 1);
    formdata.append('label', item.label);
    formdata.append('country_id', item.country?.id);
    formdata.append('city_id', item.city?.id);
    formdata.append('area_id', item.area?.id);
    formdata.append('details', item.details);
    formdata.append('map_pin', item?.map_pin);

    dispatch(AppThunks.doUpdateAddresses({id: item?.id, data: formdata})).then(
      () => {
        dispatch(AppThunks.doGetAddresses());
        dispatch(AuthThunks.doGetMyProfile());
      },
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.TopContainer}>
        <View style={{width: 20}} />
        <View style={styles.TextContainer}>
          <Text numberOfLines={1} style={styles.Title}>
            {item?.label}
          </Text>
          <Text numberOfLines={2} style={styles.description}>
            {item?.country?.name}, {item?.city?.name}, {item?.area?.name},{' '}
            {item?.details}
          </Text>
        </View>
        <AddressLocation width={'17%'} />
      </View>
      <View style={styles.Divider} />
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => item?.main != 1 && ChangeMain()}
        style={styles.RowEnd}>
        <Text style={styles.Address}>عنوان استلام البوكس</Text>
        {item?.main != 1 ? <Unchecked /> : <Checked />}
      </TouchableOpacity>
    </View>
  );
};

export default ReturnAddressCard;
