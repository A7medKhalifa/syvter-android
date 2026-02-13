import React from 'react';
import {View, ScrollView, Text, Platform, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import Header from './Components/Header';
import {FlatList} from 'react-native';
import CartBoxCard from 'components/CartBoxCard';
import Input from './Components/Input';
import Button from 'components/Button';
import DetailLine from './Components/DetailLine';
import {
  DashedLine,
  CartMethods,
  CloseModal,
  CardPay,
  CashPay,
  ActiveCheck,
  DeActiveCheck,
  ActiveToggle,
  SelectDate,
  Checked,
  Unchecked,
  DeActiveToggle,
} from 'assets/svgs';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation} from '@react-navigation/core';
import AppThunks from 'store/app/thunks';
import {EmptyCart} from 'assets/lottie';
import LottieView from 'lottie-react-native';
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';
import {Colors} from 'theme/colors';
import AppSlice, {
  selectAdded,
  selectCartData,
  selectDone,
  selectPromoValue,
} from 'store/app';
import {CalcuteCartPieces, CalcutePoints, CalcuteTotal} from 'theme/HF';
import {selectIsAuth, selectUserData} from 'store/auth';
import Toast from 'react-native-root-toast';
import GeneralSlice from 'store/general';
import SuccessPay from '../Recipt/components/SuccessPay';
import CustomDatePicker from 'components/CustomDateTimePicker/RNTimePicker';
import moment from 'moment';

const CartScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Data = useAppSelector(selectCartData);
  const user = useAppSelector(selectUserData);
  const isAuth = useAppSelector(selectIsAuth);
  const PromoValue = useAppSelector(selectPromoValue);
  const Added = useAppSelector(selectAdded);
  const Done = useAppSelector(selectDone);
  const [load, setLoad] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState(true);
  const [addLoader, setAddLoader] = React.useState(false);
  const [PromoTitle, setPromoTitle] = React.useState('');
  const [promoCodesArr, setPromocodesArr] = React.useState<any>(null);
  const [totalDiscount, setTotalDiscount] = React.useState<number>(0);
  const [paymentMethod, setPaymentMethod] = React.useState<number>(1);
  const [isMonth, setIsMonth] = React.useState(true);
  const [repeted, setIsRepeted] = React.useState(false);
  let tomorrow = new Date();
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 3);
  const [date, setDate] = React.useState(tomorrow);
  const [calenderShow, setCalenderShow] = React.useState(false);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      setLoading(true);
      dispatch(AppSlice.changeReOrderd(false));
      isAuth && dispatch(AppThunks.doGetCart()).then(() => setLoading(false));
    });
    return RenderFunction;
  }, [navigation]);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      promoCodesArr?.type == 2 &&
        setTotalDiscount(
          (CalcuteTotal(Data?.products) * promoCodesArr?.value) / 100,
        );
    });
    return RenderFunction;
  }, [Data, navigation]);

  const _AddToOrder = () => {
    if (user?.main_address?.id == undefined) {
      dispatch(AppSlice.changeAppHasError(true));
      dispatch(AppSlice.changeAppMessage('من فضلك اضف عنوانك اولا'));
    } else {
      setAddLoader(true);
      const dataToSend = {
        type: 0, // 0 Normal, 1: To Friend, 2: Free Rewards
        address_id: user?.main_address?.id,
        date_type: 0, // 0 Normal - 1 Different Date
        date: null, // nullable, required if date_type: 1
        promo_code: promoCodesArr == null ? 0 : 1, // 0 - 1
        code: promoCodesArr == null ? null : promoCodesArr?.code, // nullable
        attachment: 0, // 0 - 1
        media: null, // nullable - file upload
        gift_card: 0, // 0 - 1
        gift_card_id: null, // id from array, nullable
        payment_type: paymentMethod, // 1 Online VISA, 2 CASH
        products: Data?.products,
        promo_discount: promoCodesArr == null ? null : totalDiscount,
      };
      dispatch(GeneralSlice.changeBack(true));
      dispatch(AppThunks.doAddToOrder(dataToSend)).then((res: any) => {
        setAddLoader(false);
        if (res?.type?.includes('fulfilled')) {
          paymentMethod == 1
            ? navigation.replace('PaymentOnline', {
                amount:
                  CalcuteTotal(Data?.products) -
                  totalDiscount +
                  user?.main_address?.area?.price,
                hash: res?.payload?.data?.hash,
                orderId: res?.payload?.data?.order_id,
              })
            : dispatch(AppSlice.changeAdded(true));
        }
      });
    }
  };

  return (
    <>
      <SafeAreaView edges={['top']} style={styles.Container}>
        <SuccessPay isVisible={Added} />
        <Header />
        {Data?.products?.length != 0 && loading == false && (
          <View style={styles.divider} />
        )}
        <ScrollView showsVerticalScrollIndicator={false}>
          {(Data?.products?.length == 0 && loading == false) || !isAuth ? (
            <View style={styles.LottieContainer}>
              <LottieView
                source={EmptyCart}
                style={styles.Lottie}
                autoPlay={true}
              />
              <Text style={styles.EmptyCartTitle}>السلة فاضية!</Text>
              <Text style={styles.EmptyCartDescription}>
                السلة فاضية اطلب دلوقتي بوكسات فرش وقمر {'\n'}شبهك .. 😊
              </Text>
            </View>
          ) : loading ? (
            <FlatList
              data={[1, 2, 3, 4]}
              scrollEnabled={false}
              showsVerticalScrollIndicator={false}
              ItemSeparatorComponent={() => <View style={styles.separetor} />}
              renderItem={() => (
                <SkeletonContent
                  containerStyle={styles.containerStyle}
                  highlightColor={Colors.lwhite}
                  boneColor={Colors.lwhite}
                  animationDirection="horizontalLeft"
                  layout={[styles.layout2]}
                  isLoading={loading}
                />
              )}
            />
          ) : (
            <FlatList
              numColumns={2}
              key={'#'}
              keyExtractor={item => '#' + item.id}
              scrollEnabled={false}
              columnWrapperStyle={styles.columnWrapperStyle}
              style={{marginTop: 5}}
              showsVerticalScrollIndicator={false}
              data={Data?.products}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
              renderItem={({item}) => <CartBoxCard item={item} />}
            />
          )}
          {Data?.products?.length != 0 && loading == false && isAuth && (
            <>
              <Input
                disabled={promoCodesArr != null || load}
                value={PromoTitle}
                setValue={setPromoTitle}
                onPress={() => {
                  dispatch(AppThunks.doApplyPromoCode({code: PromoTitle})).then(
                    (res: any) => {
                      setLoad(false);
                      if (res.type.includes('fulfilled')) {
                        if (res?.payload?.data?.type == 2) {
                          setPromoTitle('');
                          setPromocodesArr({
                            code: PromoTitle,
                            value: res?.payload?.data?.percentage,
                            type: res?.payload?.data?.type,
                          });
                          setTotalDiscount(
                            (CalcuteTotal(Data?.products) *
                              res?.payload?.data?.percentage) /
                              100,
                          );
                        } else {
                          CalcuteTotal(Data?.products) <
                          PromoValue?.minimum_spend
                            ? Toast.show(
                                `Minimum spend ${PromoValue?.minimum_spend} EGP for this promocode`,
                                {
                                  duration: Toast.durations.LONG,
                                  position: Toast.positions.TOP,
                                  shadow: false,
                                  animation: true,
                                  hideOnPress: true,
                                  delay: 0,
                                  opacity: 1,
                                  containerStyle: {
                                    marginTop: Platform.OS == 'ios' ? 22 : 0,
                                    backgroundColor: '#FF2E00',
                                  },
                                },
                              )
                            : (setPromocodesArr({
                                code: PromoTitle,
                                value: res?.payload?.data?.discount,
                              }),
                              PromoTitle?.toLowerCase() !=
                                promoCodesArr?.code?.toLowerCase() &&
                                (setTotalDiscount(res?.payload?.data?.discount),
                                setPromoTitle('')));
                        }
                      }
                    },
                  );
                }}
              />
              {promoCodesArr != null && (
                <View style={styles.PromoContainer1}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      setPromocodesArr(null);
                      setTotalDiscount(0);
                    }}
                    style={styles.closeModal}>
                    <CloseModal height={22} />
                  </TouchableOpacity>
                  <Text style={styles.PromoVal}>{promoCodesArr?.code}</Text>
                </View>
              )}
              <Text style={styles.BoxTitle}>فاتورة الطلب</Text>
              <View style={styles.DetailsContainer}>
                <DetailLine
                  Title={'عدد البوكسات'}
                  Value={CalcuteCartPieces(Data?.products)}
                />
                <DetailLine
                  Title={'سعر البوكسات'}
                  Value={`${CalcuteTotal(Data?.products)?.toFixed(2)} جنية`}
                />
                <DetailLine
                  Title={'الخصومات'}
                  Value={`- ${totalDiscount?.toFixed(2)} جنية`}
                />
                {user?.main_address?.area?.price && (
                  <DetailLine
                    Title={'رسوم التوصيل'}
                    Value={`+ ${user?.main_address?.area?.price} جنية`}
                  />
                )}
                <DetailLine
                  last
                  Title={'نقاط هدايا التوفير'}
                  Value={`( ${CalcutePoints(Data?.products)} نقاط هدية )`}
                />
                {console.log(
                  user?.main_address?.area != undefined
                    ? user?.main_address?.area?.price
                    : 0,
                )}
                <DashedLine style={{marginVertical: 20}} />
                <View style={styles.RowBetween}>
                  <Text style={styles.TotalAmount}>{`${
                    user?.main_address?.area?.price
                      ? CalcuteTotal(Data?.products) -
                        totalDiscount +
                        user?.main_address?.area?.price
                      : CalcuteTotal(Data?.products) - totalDiscount
                  } جنية`}</Text>
                  <Text style={styles.TotalTitle}>السعر الاجمالي</Text>
                </View>
              </View>
              <Text style={styles.BoxTitle}>تحب تدفع ازاي؟</Text>
              <TouchableOpacity
                onPress={() => setPaymentMethod(1)}
                style={
                  paymentMethod != 1
                    ? styles.PaymentCard
                    : styles.ActivePaymentCard
                }>
                {paymentMethod == 1 ? <ActiveCheck /> : <DeActiveCheck />}
                <View style={[styles.Row, {gap: 10}]}>
                  <View style={{alignItems: 'flex-end'}}>
                    <Text style={styles.PaymentTitle}>بطاقة الائتمان</Text>
                    <Text style={styles.PaymentDes}>
                      يمكنك الدفع عن طريق بطاقة الائتمان
                    </Text>
                  </View>
                  <CardPay />
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setPaymentMethod(2)}
                style={
                  paymentMethod != 2
                    ? styles.PaymentCard
                    : styles.ActivePaymentCard
                }>
                {paymentMethod == 2 ? <ActiveCheck /> : <DeActiveCheck />}
                <View style={[styles.Row, {gap: 10}]}>
                  <View style={{alignItems: 'flex-end'}}>
                    <Text style={styles.PaymentTitle}>دفع نقدي</Text>
                    <Text style={styles.PaymentDes}>
                      ادفع نقديا عند استلام البوكسات
                    </Text>
                  </View>
                  <CashPay />
                </View>
              </TouchableOpacity>

              {/* <Text style={styles.BoxTitle}>اعادة الطلب بشكل تلقائي</Text> */}
              {/* <View style={[styles.DetailsContainer, { borderColor: '#EAEAEA' }]}>
                <View style={styles.RowBetween}>
                  {
                    repeted ?
                      <ActiveToggle onPress={() => setIsRepeted(false)} />
                      :
                      <DeActiveToggle onPress={() => setIsRepeted(true)} />
                  }
                  <TouchableOpacity onPress={() => { setCalenderShow(true) }} activeOpacity={.8} style={styles.HeaderRightContainer}>
                    <View style={styles.HeaderTextContainer}>
                      <Text style={styles.DeliveredToText}>اعادة الطلب بشكل تلقائي</Text>
                      <Text style={styles.DeliveredToPlace}>{moment(date)?.format('DD MMMM yyy')}</Text>
                    </View>
                    <SelectDate />
                  </TouchableOpacity>
                </View>
                {
                  repeted && <>
                    <View style={[styles.divider, { marginVertical: 15, marginBottom: 20 }]} />
                    <View style={styles.RowBetween}>
                      <TouchableOpacity activeOpacity={.8} onPress={() => { setIsMonth(v => !v) }} style={[styles.Row, { justifyContent: 'flex-end' }]}>
                        <Text style={styles.FastDelivary}>ارسال الطلب اسبوعيا </Text>
                        {!isMonth ? <Checked height={18} /> : <Unchecked height={18} />}
                      </TouchableOpacity>
                      <TouchableOpacity activeOpacity={.8} onPress={() => { setIsMonth(v => !v) }} style={[styles.Row, { justifyContent: 'flex-end' }]}>
                        <Text style={styles.FastDelivary}>ارسال الطلب شهريا</Text>
                        {isMonth ? <Checked height={18} /> : <Unchecked height={18} />}
                      </TouchableOpacity>
                    </View>
                  </>
                }
              </View> */}
            </>
          )}
          <View style={{height: 20}} />
        </ScrollView>
        {Data?.products?.length != 0 && loading == false && isAuth ? (
          <Button
            load={addLoader}
            Title="اشتريهم دلوقتي مستني الحاجه تغلى؟"
            onPress={() => {
              _AddToOrder();
            }}
            style={styles.CartMethods}
          />
        ) : (
          <CartMethods width={'100%'} style={styles.CartMethods} />
        )}
        <CustomDatePicker
          date={date}
          setDate={setDate}
          calenderShow={calenderShow}
          setCalenderShow={setCalenderShow}
        />
      </SafeAreaView>
    </>
  );
};

export default CartScreen;
