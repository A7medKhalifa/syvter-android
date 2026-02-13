import {
  View,
  Text,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import {
  ActiveToggle,
  BackProduct,
  ProductBill,
  ShareIcon,
  Star,
  UnfillFavProduct,
  FillFavProduct,
} from 'assets/svgs';
import BoxItem from 'components/BoxItem';
import BoxCard from 'components/BoxCard';
import AddCartButton from 'components/AddCartButton';
import ImageSlider from './components/ImageSlider';
import RatingBox from 'components/RatingBox';
import ProductDetails from './components/ProductDetails';
import {useNavigation, useRoute} from '@react-navigation/native';
import {onSharePressed} from 'theme/shareProduct';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {
  selectAdded,
  selectCartData,
  selectFavourites,
  selectProductDetails,
} from 'store/app';
import {selectIsAuth} from 'store/auth';
import AuthModal from 'components/AuthModal';
import GeneralSlice from 'store/general';
import {isInt} from 'theme/HF';
import {PanGestureHandler} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  clamp,
} from 'react-native-reanimated';
import Video from 'react-native-fast-video';
import DeviceInfo from 'react-native-device-info';

const {width, height} = Dimensions.get('window');
const BoxDetailScreen = () => {
  const {id, type, reward}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Data = useAppSelector(selectProductDetails);
  const Favourites = useAppSelector(selectFavourites);
  const isAuth = useAppSelector(selectIsAuth);
  const Added = useAppSelector(selectAdded);
  const cartItems = useAppSelector(selectCartData);
  const [loading, setLoading] = React.useState(true);
  const [addLoading, setAddLoading] = React.useState(false);
  const [buyLoading, setBuyLoading] = React.useState(false);
  const [index, setIndex] = React.useState<any>(null);
  const [isVisible, setIsVisible] = React.useState(false);
  const [isVisibleAuth, setIsVisibleAuth] = React.useState(false);

  const videoRef = React.useRef(null);
  const [visible, setVisible] = React.useState(true);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const isInCart = cartItems?.products?.some((product: any) => {
    return product?.id == Data?.id;
  });

  const onGestureEvent = useAnimatedGestureHandler({
    onStart: (_, context) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event: any, context: any) => {
      translateX.value = clamp(
        context.startX + event.translationX,
        0,
        width - 120,
      );
      translateY.value = clamp(
        context.startY + event.translationY,
        0,
        height - 240,
      );
    },
    onEnd: () => {
      translateX.value = withSpring(translateX.value);
      translateY.value = withSpring(translateY.value);
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{translateX: translateX.value}, {translateY: translateY.value}],
  }));

  const handleTap = () => {
    navigation.navigate('Reels', {
      product_id: null,
      type: 'Back',
      reel_id: Data?.reel?.id,
    });
  };

  const handleVisibility = () => {
    setVisible(!visible);
  };

  let exist = Favourites?.some((ele: any) => ele?.id == id);
  const doFavouriteOperation = () => {
    !exist
      ? dispatch(AppThunks.doAddFavorites(id)).then(() => {
          dispatch(AppThunks.doGetFavorites());
        })
      : dispatch(AppThunks.doRemoveFavorites(id)).then(() => {
          dispatch(AppThunks.doGetFavorites());
        });
  };
  const _addToCart = () => {
    setAddLoading(true);
    const formdata: any = new FormData();
    formdata.append('product_id', id);
    formdata.append('quantity', 1);
    dispatch(AppThunks.doAddToCart(formdata)).then(() => {
      dispatch(AppThunks.doGetCart()).then(() => {
        setAddLoading(false);
      });
    });
  };

  const _buyNow = () => {
    setBuyLoading(true);
    const formdata: any = new FormData();
    formdata.append('product_id', id);
    formdata.append('quantity', 1);
    dispatch(AppThunks.doAddToCart(formdata)).then((res: any) => {
      if (res?.payload?.status == 1) {
        setBuyLoading(false);
        navigation.navigate('Cart');
      }
    });
  };
  const _addToFreeCart = () => {
    setAddLoading(true);
    const formdata: any = new FormData();
    formdata.append('reward_id', reward);
    formdata.append('quantity', 1);
    dispatch(AppThunks.doAddToRewardCart(formdata)).then(() =>
      setAddLoading(false),
    );
  };
  React.useEffect(() => {
    setLoading(true);
    dispatch(AppThunks.doGetProductDetails(id)).then(() => {
      setLoading(false);
    });
  }, [id]);
  React.useEffect(() => {
    Added && reward !== null && navigation.goBack();
  }, [Added]);

  const hasNotch = DeviceInfo.hasNotch();

  return loading ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <SafeAreaView edges={['top']} style={styles.Container}>
      {Data?.reel != null && visible && (
        <PanGestureHandler onGestureEvent={onGestureEvent}>
          <Animated.View
            style={[styles.videoContainer, {top: 240}, animatedStyle]}>
            <TouchableOpacity
              style={styles.videoTouchArea}
              activeOpacity={1}
              onPress={handleTap}>
              <Video
                muted={true}
                ref={videoRef}
                source={{uri: Data?.reel?.media}}
                style={styles.video}
                paused={false}
                resizeMode="cover"
              />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.closeButton}
              onPress={handleVisibility}>
              <Text style={styles.closeButtonText}>X</Text>
            </TouchableOpacity>
          </Animated.View>
        </PanGestureHandler>
      )}
      <AuthModal isVisible={isVisibleAuth} setIsVisable={setIsVisibleAuth} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.ImageContainer}>
          <BackProduct
            onPress={() => {
              dispatch(GeneralSlice.changeBack(true));
              type == 'back' ? navigation.goBack() : navigation.replace('App');
            }}
            style={styles.BackProduct}
          />
          <TouchableOpacity
            style={{alignSelf: 'flex-start'}}
            activeOpacity={0.8}
            onPress={() =>
              isAuth ? doFavouriteOperation() : setIsVisibleAuth(true)
            }>
            {exist ? <FillFavProduct /> : <UnfillFavProduct />}
          </TouchableOpacity>
          <ImageSlider />
        </View>
        <Text numberOfLines={2} style={styles.Title}>
          {Data?.name}
        </Text>
        <View style={styles.RowBetween}>
          <ShareIcon
            width={'15%'}
            onPress={() => {
              onSharePressed(id);
            }}
          />
          <View style={styles.DescriptionContainer}>
            <Text numberOfLines={1} style={styles.Description}>
              احصل علي {reward != null ? 0 : Data?.bonus_points} نقاط مجاناً بعد
              الشراء ( يتم احتسابها عند الدفع )
            </Text>
            <View style={[styles.RowBetween, {width: '95%'}]}>
              <View style={[styles.Row, {marginTop: 8}]}>
                <Text style={styles.Rate}>
                  {Data?.rating == null
                    ? 0
                    : isInt(Data?.rating)
                    ? Data?.rating
                    : Data?.rating?.toFixed(1)}
                </Text>
                <Star height={15} width={10} />
              </View>
              {reward != null ? (
                <View style={styles.priceContainer}>
                  <Text style={styles.price}>مجاني</Text>
                </View>
              ) : (
                <View style={styles.priceContainer}>
                  <Text style={styles.discountPrice}> {Data?.price}جنية</Text>
                  {Data?.discount_price > 0 && (
                    <Text style={styles.price}>{Data?.discount_price}جنية</Text>
                  )}
                </View>
              )}
            </View>
          </View>
        </View>
        {Data?.items.length > 0 && (
          <Text style={[styles.BoxTitle]}>محتويات البوكس</Text>
        )}
        <FlatList
          data={Data?.items}
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={styles.Divider} />}
          renderItem={({item, index}) => (
            <BoxItem
              reward={reward}
              item={item}
              onPress={() => {
                setIndex(index);
                setIsVisible(true);
              }}
            />
          )}
        />
        {/*
                    <Text style={[styles.BoxTitle, { fontWeight: '500' }]}>شروط الشراء</Text>
                    <Text style={styles.CondetionDescription}>يجب ان لا يقل محتوي البوكس عن 4 منتجات يمكنك زيادة العدد فقط</Text>
                     */}
        <FlatList
          data={[1]}
          horizontal
          style={{alignSelf: 'flex-end'}}
          renderItem={() => (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate('CategoriesData', {id: Data?.category_id})
              }
              style={styles.CategoryContainer}>
              <Text style={styles.CategoryTitle}>{Data?.category?.name}</Text>
            </TouchableOpacity>
          )}
        />

        {Data?.related_product?.length > 0 && (
          <>
            <View style={styles.RowBetween}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  navigation.navigate('CategoriesData', {
                    id: Data?.category_id,
                  });
                }}>
                <Text style={styles.ShowAll}>عرض الكل</Text>
              </TouchableOpacity>
              <Text style={styles.BoxTitle}>بوكسات قد تعجبك</Text>
            </View>
            <FlatList
              inverted
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.FlatList}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
              data={Data?.related_product}
              renderItem={({item}) => (
                <View
                  style={[
                    styles.Row,
                    {
                      marginLeft: 15,
                    },
                  ]}>
                  <BoxCard item={item} />
                </View>
              )}
            />
          </>
        )}
        {Data?.ratings?.length != 0 && (
          <>
            <View style={styles.RowBetween}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  navigation.navigate('RatingHistory', {id});
                }}>
                <Text style={styles.ShowAll}>عرض الكل</Text>
              </TouchableOpacity>
              <Text style={styles.BoxTitle}>تقييمات المستخدمين</Text>
            </View>

            <FlatList
              data={Data?.ratings?.slice(0, 2)}
              renderItem={({item}) => <RatingBox item={item} />}
              ItemSeparatorComponent={() => <View style={{height: 15}} />}
            />
          </>
        )}

        <View style={{height: 20}} />
      </ScrollView>
      {reward != null ? (
        <View style={styles.BottomSheet}>
          <AddCartButton
            title="احصل عليها مجاناً"
            onPress={() => _addToFreeCart()}
            load={addLoading}
            fontStyle={styles.AddCartButtonText}
            style={styles.AddCartButton2}
          />
        </View>
      ) : isInCart ? (
        <View style={styles.BottomSheet}>
          <AddCartButton
            title="انتقل للسله"
            onPress={() => navigation.navigate('Cart')}
            fontStyle={styles.AddCartButtonText}
            style={styles.AddedCartButton}
          />
        </View>
      ) : (
        <View style={styles.BottomSheet}>
          {/* <ActiveToggle />
                    <Text style={styles.BottomSheetTitle1}>نفذت الكمية<Text style={styles.BottomSheetTitle2}> “ مش عايز يروح عليك البوكس اما يوصل نقولك ؟</Text></Text>
                    <ProductBill /> */}
          <TouchableOpacity
            disabled={buyLoading}
            onPress={() => _buyNow()}
            activeOpacity={0.8}
            style={styles.BuyButton}>
            <Text style={styles.BuyButtonText}>شراء الان</Text>
          </TouchableOpacity>
          <AddCartButton
            disabled={buyLoading || addLoading}
            onPress={() => (isAuth ? _addToCart() : setIsVisibleAuth(true))}
            load={addLoading}
            fontStyle={styles.AddCartButtonText}
            style={styles.AddCartButton}
          />
        </View>
      )}
      {index != null && (
        <ProductDetails
          reward
          index={index}
          isVisible={isVisible}
          setIsVisible={setIsVisible}
        />
      )}
    </SafeAreaView>
  );
};

export default BoxDetailScreen;
