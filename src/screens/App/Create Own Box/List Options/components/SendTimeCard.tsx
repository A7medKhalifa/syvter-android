import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {Checked2, ToFriend, Unchecked, ToMyAddress} from 'assets/svgs';
import {styles} from '../styles';
import {useAppSelector} from 'store/store';
import {selectUserData} from 'store/auth';
import {selectToFriendData} from 'store/general';
import {useNavigation} from '@react-navigation/native';

const SendTypeCard = ({
  CheckedDelivered,
  setCheckedDelivered,
  data,
  price,
  GiftWrapsId
}: {
  CheckedDelivered?: number;
  setCheckedDelivered?: any;
  data?: any;
  price?: any;
  GiftWrapsId?:any
}) => {
  const UserData = useAppSelector(selectUserData);
  const FriendData = useAppSelector(selectToFriendData);
  const navigation = useNavigation<any>();
  return (
    <View style={styles.SendTypeCardContainer}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          setCheckedDelivered(0);
        }}
        style={styles.SendTypeCardRow}>
        <View style={styles.SendTypeCardTextContainer}>
          <Text style={styles.SendTypeCardTitle}>ارسال كهدية الى صديق</Text>
          {FriendData != null ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                navigation.navigate('AddFriendAddress', {data, price,GiftWrapsId});
              }}>
              <Text numberOfLines={1} style={styles.DeliveredToPlace}>
                {FriendData?.country?.name}, {FriendData?.city?.name},{' '}
                {FriendData?.area?.name}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => {
                navigation.navigate('AddFriendAddress', {data, price});
              }}>
              <Text numberOfLines={1} style={styles.DeliveredToPlace}>
                اضغط لاضافة عنوان المستلم
              </Text>
            </TouchableOpacity>
          )}
        </View>
        <ToFriend />
        {CheckedDelivered == 0 ? <Checked2 /> : <Unchecked />}
      </TouchableOpacity>

      <View style={styles.divider} />

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          setCheckedDelivered(1);
        }}
        style={styles.SendTypeCardRow}>
        <View style={styles.SendTypeCardTextContainer}>
          <Text style={styles.SendTypeCardTitle}>ارسال الى عنواني</Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              navigation.navigate('Addresses');
            }}>
            <Text numberOfLines={1} style={styles.DeliveredToPlace}>
              {UserData?.main_address?.country?.name},{' '}
              {UserData?.main_address?.city?.name},{' '}
              {UserData?.main_address?.area?.name},{' '}
              {UserData?.main_address?.details}
            </Text>
          </TouchableOpacity>
        </View>
        <ToMyAddress />
        {CheckedDelivered == 1 ? <Checked2 /> : <Unchecked />}
      </TouchableOpacity>
    </View>
  );
};

export default SendTypeCard;
