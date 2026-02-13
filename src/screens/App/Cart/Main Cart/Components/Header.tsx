import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {DeliveredTo, DeDeliveredTo} from 'assets/svgs';
import {styles} from '../styles';
import {useNavigation} from '@react-navigation/core';
import {useAppSelector} from 'store/store';
import {selectIsAuth, selectUserData} from 'store/auth';

const Header = () => {
  const navigation = useNavigation<any>();
  const UserData = useAppSelector(selectUserData);
  const isAuth = useAppSelector(selectIsAuth);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => {
        navigation.navigate('Addresses');
      }}
      style={styles.HeaderContainer}>
      {isAuth ? (
        UserData?.main_address ? (
          <View style={styles.ChangeButton}>
            <Text style={styles.ChangeButtonText}>تغيير العنوان</Text>
          </View>
        ) : (
          <View style={styles.ChangeButton}>
            <Text style={styles.ChangeButtonText}>اضافه عنوان</Text>
          </View>
        )
      ) : (
        <View style={{width: 70}} />
      )}

      <View style={styles.HeaderRightContainer}>
        <View style={styles.HeaderTextContainer}>
          <Text numberOfLines={1} style={styles.DeliveredToText}>
            {' '}
            {UserData?.main_address?.label} الشحن الى
          </Text>
          {isAuth ? (
            UserData?.main_address ? (
              <Text numberOfLines={1} style={styles.DeliveredToPlace}>
                {UserData?.main_address?.country?.name},{' '}
                {UserData?.main_address?.city?.name},{' '}
                {UserData?.main_address?.area?.name},{' '}
                {UserData?.main_address?.details}
              </Text>
            ) : (
              <Text numberOfLines={1} style={styles.DeliveredToPlace}>
                يرجي اضافه عنوان خاص بك
              </Text>
            )
          ) : (
            <Text numberOfLines={1} style={styles.DeliveredToPlace}>
              يرجي تسجيل دخولك اولا..{' '}
            </Text>
          )}
        </View>
        {!isAuth ? <DeDeliveredTo /> : <DeliveredTo />}
      </View>
    </TouchableOpacity>
  );
};

export default Header;
