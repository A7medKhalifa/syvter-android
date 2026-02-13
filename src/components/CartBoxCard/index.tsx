import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {EmptyHeart, FillHeart, Minus2, Plus2, Star} from 'assets/svgs';
import {it} from 'node:test';
import FastImage from 'react-native-fast-image';
import AppThunks from 'store/app/thunks';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation} from '@react-navigation/core';
import {selectFavourites} from 'store/app';

const CartBoxCard = ({item}: {item?: any}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Favourites = useAppSelector(selectFavourites);
  const [imgs, setImgs] = React.useState<any>([]);
  const getImgs = () => {
    const images = [];
    for (let i = 0; i < item?.items?.length; i++) {
      images.push(item?.items[i]?.image);
    }
    setImgs(images);
  };
  React.useEffect(() => {
    getImgs();
  }, [item]);
  let exist = Favourites?.some((ele: any) => ele?.id == item?.id);
  const doFavouriteOperation = () => {
    !exist
      ? dispatch(AppThunks.doAddFavorites(item?.id)).then(() => {
          dispatch(AppThunks.doGetFavorites());
        })
      : dispatch(AppThunks.doRemoveFavorites(item?.id)).then(() => {
          dispatch(AppThunks.doGetFavorites());
        });
  };
  const _doUpdateCart = (num: number) => {
    const formdata: any = new FormData();
    formdata.append('product_id', item?.id);
    formdata.append('quantity', num);
    dispatch(AppThunks.doUpdateCart(formdata)).then(() => {
      dispatch(AppThunks.doGetCart());
    });
  };

  return (
    <View style={styles.BoxCardContainer}>
      <View style={styles.BoxCardImagesContainer}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => doFavouriteOperation()}>
          {exist ? <FillHeart /> : <EmptyHeart />}
        </TouchableOpacity>
        {item?.discount_percentage != 0 && (
          <View style={styles.DiscountContainer}>
            <Text style={styles.DiscountValue}>
              {item?.discount_percentage}%
            </Text>
          </View>
        )}
        {item?.new == 1 && (
          <View
            style={[
              styles.NewContainer,
              {right: item?.discount_percentage == 0 ? 10 : 40},
            ]}>
            <Text style={styles.NewValue}>جديد</Text>
          </View>
        )}
        <FastImage
          style={styles.BoxCardBigImage}
          resizeMode="contain"
          source={{uri: imgs[0]}}
        />
        <View style={styles.BoxCardSmallImagesContainer}>
          <View style={styles.BoxCardSmallImageContainer}>
            <FastImage
              resizeMode="contain"
              style={styles.BoxCardSmallImage}
              source={{uri: imgs[1]}}
            />
          </View>
          <View style={styles.BoxCardSmallImageContainer}>
            <FastImage
              resizeMode="contain"
              style={styles.BoxCardSmallImage}
              source={{uri: imgs[2]}}
            />
          </View>
          <View style={styles.BoxCardSmallImageContainer}>
            <FastImage
              resizeMode="contain"
              style={styles.BoxCardSmallImage}
              source={{uri: imgs[3]}}
            />
          </View>
        </View>
      </View>
      <View style={styles.BoxCardInfoContainer}>
        <Text numberOfLines={2} style={styles.BoxCardTitle}>
          {item?.name}
        </Text>
        <Text style={styles.NewCountTitle}>
          عدد المنتجات داخل البوكس "{item?.items?.length}"
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>
            {(item?.quantity * item?.price)?.toFixed(0)} جنية
          </Text>
          {item?.discount_price > 0 && (
            <Text style={styles.discountPrice}>
              {(item?.quantity * item?.discount_price)?.toFixed(0)} جنية
            </Text>
          )}
        </View>
        <View style={[styles.RowBetween]}>
          <Minus2
            onPress={() => {
              _doUpdateCart(item?.quantity - 1);
            }}
          />
          <View style={styles.NumContainer}>
            <Text style={styles.Quantity}>{item?.quantity}</Text>
          </View>
          <Plus2
            onPress={() => {
              _doUpdateCart(item?.quantity + 1);
            }}
          />
        </View>

        {/* <View style={styles.RowBetween}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => doFavouriteOperation()}>
            {exist ? <FillHeart /> : <EmptyHeart />}
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              navigation.navigate('BoxDetails', {
                id: item?.id,
                type: 'Notback',
                reward: null,
              })
            }
            style={styles.Button}>
            <Text style={styles.ButtonTitle}>عرض منتجات البوكس</Text>
          </TouchableOpacity>
        </View> */}
      </View>
    </View>
  );
};

export default CartBoxCard;
