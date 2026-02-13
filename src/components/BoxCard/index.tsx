import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from './styles';
import {
  FillHeart,
  EmptyHeart,
  NewAddToCart,
  Plus,
  Star,
  CART1,
  CART2,
} from 'assets/svgs';
import AddCartButton from 'components/AddCartButton';
import {useNavigation} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectCartData, selectFavourites} from 'store/app';
import AppThunks from 'store/app/thunks';
import FastImage from 'react-native-fast-image';
import AuthModal from 'components/AuthModal';
import {selectIsAuth} from 'store/auth';
import {isInt} from 'theme/HF';

const BoxCard = ({item, type}: {item?: any; type?: any}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Favourites = useAppSelector(selectFavourites);
  const isAuth = useAppSelector(selectIsAuth);
  const [addLoading, setAddLoading] = React.useState(false);
  const [imgs, setImgs] = React.useState<any>([]);
  const [isVisible, setIsVisible] = React.useState<any>(false);
  const cartItems = useAppSelector(selectCartData);

  const isInCart = cartItems?.products?.some((product: any) => {
    return product?.id == item?.id;
  });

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

  const _addToCart = () => {
    setAddLoading(true);
    const formdata: any = new FormData();
    formdata.append('product_id', item?.id);
    formdata.append('quantity', 1);
    dispatch(AppThunks.doAddToCart(formdata)).then(() => {
      dispatch(AppThunks.doGetCart()).then(() => {
        setAddLoading(false);
      });
    });
  };
  return type == 'one' ? (
    <TouchableOpacity
      disabled={item?.name?.includes('customized')}
      activeOpacity={0.8}
      onPress={() => {
        navigation.navigate('BoxDetails', {
          id: item?.id,
          type: 'back',
          reward: null,
        });
      }}
      style={styles.BoxCardContainer}>
      <AuthModal isVisible={isVisible} setIsVisable={setIsVisible} />
      <View style={styles.BoxCardInfoContainer}>
        <Text numberOfLines={2} style={styles.BoxCardTitle}>
          {item?.name}
        </Text>
        <Text numberOfLines={1} style={styles.BoxCardCategory}>
          {item?.category?.name}
        </Text>
        <View style={styles.Divider} />
        <Text numberOfLines={1} style={styles.BoxCardpoints}>
          احصل علي {item?.bonus_points} نقاط مجاناً بعد الشراء
        </Text>
        <View style={styles.RowBetween}>
          <View style={styles.Row}>
            <Text style={styles.Rate}>
              {item?.rating == null
                ? 0
                : isInt(item?.rating)
                ? item?.rating
                : item?.rating?.toFixed(1)}
            </Text>
            <Star />
          </View>
          <View style={styles.Row}>
            <Text style={styles.CountTitle}>منتجات داخل البوكس</Text>
            <View style={styles.CountContainer}>
              <Text style={styles.CountNum}>{item?.items?.length}</Text>
            </View>
          </View>
        </View>
        <View style={styles.priceContainer}>
          {item?.discount_price > 0 && (
            <Text style={styles.price}>{item?.price} جنية</Text>
          )}
          <Text style={styles.discountPrice}>
            {item?.discount_price > 0 ? item?.discount_price : item?.price} جنية
          </Text>
        </View>
        <View style={styles.RowBetween}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() =>
              isAuth ? doFavouriteOperation() : setIsVisible(true)
            }>
            {exist ? <FillHeart /> : <EmptyHeart />}
          </TouchableOpacity>
          {isInCart ? (
            <AddCartButton
              title="انتفل للسله"
              onPress={() => {
                navigation.navigate('Cart');
              }}
              style={styles.Button2}
            />
          ) : (
            <AddCartButton
              load={addLoading}
              onPress={() => {
                isAuth ? _addToCart() : setIsVisible(true);
              }}
              style={styles.Button}
            />
          )}
        </View>
      </View>
      <View style={styles.BoxCardImagesContainer}>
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
              {right: item?.discount_percentage == 0 ? 13 : 60},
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
          {imgs[1] != undefined && (
            <View style={styles.BoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[1]}}
              />
            </View>
          )}
          {imgs[2] != undefined && (
            <View style={styles.BoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[2]}}
              />
            </View>
          )}
          {imgs[3] != undefined && (
            <View style={styles.BoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[3]}}
              />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ) : (
    <TouchableOpacity
      disabled={item?.name?.includes('customized')}
      onPress={() => {
        navigation.navigate('BoxDetails', {
          id: item?.id,
          type: 'back',
          reward: null,
        });
      }}
      activeOpacity={0.8}
      style={styles.NewBoxCardContainer}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.FavButton}
        onPress={() => (isAuth ? doFavouriteOperation() : setIsVisible(true))}>
        {exist ? <FillHeart /> : <EmptyHeart />}
      </TouchableOpacity>
      <View style={styles.NewBoxCardImagesContainer}>
        {item?.discount_percentage != 0 && (
          <View style={styles.NewDiscountContainer}>
            <Text style={styles.NewDiscountValue}>
              {item?.discount_percentage}%
            </Text>
          </View>
        )}
        {item?.new == 1 && (
          <View
            style={[
              styles.NewNewContainer,
              {right: item?.discount_percentage == 0 ? 10 : 40},
            ]}>
            <Text style={styles.NewNewValue}>جديد</Text>
          </View>
        )}
        <FastImage
          style={styles.NewBoxCardBigImage}
          resizeMode="contain"
          source={{uri: imgs[0]}}
        />
        <View style={styles.NewBoxCardSmallImagesContainer}>
          {imgs[1] != undefined && (
            <View style={styles.NewBoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[1]}}
              />
            </View>
          )}
          {imgs[2] != undefined && (
            <View style={styles.NewBoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[2]}}
              />
            </View>
          )}
          {imgs[3] != undefined && (
            <View style={styles.NewBoxCardSmallImageContainer}>
              <FastImage
                resizeMode="contain"
                style={styles.BoxCardSmallImage}
                source={{uri: imgs[3]}}
              />
            </View>
          )}
        </View>
      </View>
      <View style={styles.NewBoxCardInfoContainer}>
        <Text numberOfLines={2} style={styles.NewBoxCardTitle}>
          {item?.name}
        </Text>
        <Text style={styles.NewCountTitle}>
          عدد المنتجات داخل البوكس "{item?.items?.length}"
        </Text>
        <View style={styles.RowBetween}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              isAuth
                ? isInCart
                  ? navigation.navigate('Cart')
                  : _addToCart()
                : setIsVisible(true);
            }}>
            {isInCart ? (
              <View style={styles.cartContainer}>
                <CART2 height={15} />
              </View>
            ) : (
              <NewAddToCart />
            )}
          </TouchableOpacity>
          <View style={styles.priceContainer}>
            {item?.discount_price > 0 && (
              <Text style={styles.Newprice}>{item?.price}جنية</Text>
            )}
            <Text style={styles.NewdiscountPrice}>
              {item?.discount_price > 0 ? item?.discount_price : item?.price}
              جنية
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default BoxCard;
