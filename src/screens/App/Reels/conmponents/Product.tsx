import {View, Text, TouchableOpacity, Image} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import FastImage from 'react-native-fast-image';
import {CART2} from 'assets/svgs';
import {useNavigation} from '@react-navigation/native';
import AppThunks from 'store/app/thunks';
import {useAppDispatch, useAppSelector} from 'store/store';
import LottieView from 'lottie-react-native';
import {ButtonLoading} from 'assets/lottie';
import {selectIsAuth} from 'store/auth';
import AuthModal from 'components/AuthModal';
import {selectCartData} from 'store/app';

const ProductData = ({item, setPaused}: {item: any; setPaused: any}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const isAuth = useAppSelector(selectIsAuth);
  const cartItems = useAppSelector(selectCartData);
  const [isVisible, setIsVisible] = React.useState<any>(false);
  const [addLoading, setAddLoading] = React.useState<any>(false);

  const isInCart = cartItems?.products?.some((product: any) => {
    return product?.id == item?.product?.id;
  });

  const _addToCart = () => {
    if (isAuth) {
      setAddLoading(true);
      const formdata: any = new FormData();
      formdata.append('product_id', item?.product?.id);
      formdata.append('quantity', 1);
      dispatch(AppThunks.doAddToCart(formdata)).then(() => {
        dispatch(AppThunks.doGetCart()).then(() => {
          setAddLoading(false);
        });
      });
    } else {
      setIsVisible(true);
      setPaused(true);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() =>
        navigation.navigate('BoxDetails', {
          id: item?.product?.id,
          type: 'back',
          reward: null,
        })
      }
      style={styles.ProductContainer}>
      <AuthModal isVisible={isVisible} setIsVisable={setIsVisible} />
      <View style={styles.Swiper}>
        <FastImage
          source={{uri: item?.product?.items[0]?.image}}
          style={styles.SliderImage}
          resizeMode="contain"
        />
        {/* <SwiperFlatList
          style={styles.SwiperFlatList}
          autoplay
          autoplayDelay={3}
          autoplayLoop
          index={2}
          paginationStyleItemActive={styles.activeDotStyle}
          paginationStyleItemInactive={styles.dotStyle}
          paginationDefaultColor={'transparent'}
          paginationStyleItem={styles.dotStyle}
          paginationActiveColor={Colors.primary}
          showPagination
          data={imgs}
          renderItem={({item}) => (
            <>
              <FastImage
                resizeMode="contain"
                source={{uri: item}}
                style={styles.SliderImage}
              />
            </>
          )}
        /> */}
      </View>
      <View style={styles.ProductData}>
        <Text numberOfLines={2} style={styles.ProductTitle}>
          {item?.product?.name}
        </Text>
        <View>
          <View style={styles.ProductCountContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                isInCart ? navigation.navigate('Cart') : _addToCart()
              }
              style={
                isInCart
                  ? styles.AddedInCartContainer
                  : styles.AddToCartContainer
              }>
              {addLoading ? (
                <LottieView
                  autoPlay
                  style={styles.loader}
                  source={ButtonLoading}
                />
              ) : (
                <CART2 />
              )}
            </TouchableOpacity>
            <View style={styles.ProductCount}>
              <View style={styles.priceContainer}>
                {item?.product?.discount_price > 0 && (
                  <Text style={styles.price}>{item?.product?.price}جنية</Text>
                )}
                <Text style={styles.discountPrice}>
                  {item?.product?.discount_price > 0
                    ? item?.product?.discount_price
                    : item?.product?.price}
                  جنية
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductData;
