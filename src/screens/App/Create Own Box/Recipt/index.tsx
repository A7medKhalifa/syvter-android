import {
  View,
  Text,
  FlatList,
  ScrollView,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackSearchHeader from 'components/TitleBackSearchHeader';
import {
  ActiveCheck,
  CardPay,
  CashPay,
  CloseModal,
  DashedLine,
  DeActiveCheck,
  SelectBoxSlider4,
} from 'assets/svgs';
import Button from 'components/Button';
import Toast from 'react-native-root-toast';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {
  selectCustomBoxData,
  selectCustomBoxIds,
} from 'store/general';
import {CalcuteBoxTotal} from 'theme/HF';
import GeneralThunks from 'store/general/thunks';
import {useNavigation, useRoute} from '@react-navigation/native';
import BoxItems from './components/BoxItems';
import Input from 'screens/App/Cart/Main Cart/Components/Input';
import AppThunks from 'store/app/thunks';
import AppSlice, {selectPromoValue} from 'store/app';
import DetailLine from 'screens/App/Cart/Main Cart/Components/DetailLine';
import {selectUserData} from 'store/auth';

const CustomBoxeReciptScreen = () => {
  const {data, price}: any = useRoute().params;
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const [load, setLoad] = React.useState(false);
  const [PromoTitle, setPromoTitle] = React.useState('');
  const [addLoader, setAddLoader] = React.useState(false);
  const [promoCodesArr, setPromocodesArr] = React.useState<any>(null);
  const [totalDiscount, setTotalDiscount] = React.useState<number>(0);
  const [paymentMethod, setPaymentMethod] = React.useState<number>(1);
  const BoxData = useAppSelector(selectCustomBoxData);
  const BoxIds = useAppSelector(selectCustomBoxIds);
  const UserData = useAppSelector(selectUserData);
  const PromoValue = useAppSelector(selectPromoValue);

  React.useEffect(() => {
    dispatch(GeneralThunks.doGetGiftCards());
    dispatch(GeneralThunks.doGetGiftWraps());
  }, []);

  console.error(data?.wrap);

  const _AddToOrder = () => {
    setAddLoader(true);
    const dataToSend = {
      type: data?.type,
      gift_address: data?.gift_address,
      address_id: data?.address_id,
      date_type: data?.date_type,
      wrap_id: data?.wrap?.id,
      date: `${data?.date}`,
      promo_code: promoCodesArr == null ? 0 : 1,
      code: promoCodesArr == null ? null : promoCodesArr?.code,
      attachment: data?.attachment,
      media: data?.media != null ? data?.media : null,
      gift_card: data?.gift_card,
      gift_card_id: data?.gift_card_id,
      payment_type: paymentMethod, // 1 Online VISA, 2 CASH
      products: data?.data,
      promo_discount: promoCodesArr == null ? null : totalDiscount,
    };

    dispatch(GeneralSlice.changeBack(true));
    dispatch(AppThunks.doAddToOrder(dataToSend)).then((res: any) => {
      setAddLoader(false);
      if (res?.type?.includes('fulfilled')) {
        dispatch(GeneralSlice.changeCustomBoxData([]));
        dispatch(GeneralSlice.changeCustomBoxIDs([]));
        paymentMethod == 1
          ? navigation.replace('PaymentOnline', {
              amount:
                CalcuteBoxTotal2(BoxData, BoxIds) +
                UserData?.main_address?.area?.price +
                price -
                totalDiscount,
              hash: res?.payload?.data?.hash,
              orderId: res?.payload?.data?.order_id,
            })
          : (navigation.replace('App'),
            dispatch(AppSlice.changeAppHasError(false)),
            dispatch(AppSlice.changeAppMessage(res.payload?.message)));
      }
    });
    // dispatch(AppThunks.doAddToOrder(dataToSend)).then((res: any) => {
    //   setAddLoader(false);
    //   if (res.type.includes('fulfilled')) {
    //     dispatch(AppSlice.changeAppMessage(res.payload?.message));
    //     dispatch(AppSlice.changeAppHasError(false));
    //     dispatch(GeneralSlice.changeCustomBoxData([]));
    //     dispatch(GeneralSlice.changeCustomBoxIDs([]));
    //     navigation.replace('App');
    //   }
    // });
  };

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      promoCodesArr?.type == 2 &&
        setTotalDiscount(
          (CalcuteBoxTotal2(BoxData, BoxIds) * promoCodesArr?.value) / 100,
        );
    });
    return RenderFunction;
  }, [BoxData, navigation]);

  function CalcuteBoxTotal2(cartitemArr: any, customBoxIds: any) {
    let totalPrice = 0;

    // Iterate through each item in the cart
    for (let index = 0; index < cartitemArr.length; index++) {
      const item = cartitemArr[index];
      const boxId = customBoxIds[index];

      if (!boxId) continue;

      // Find the variation if the item has variants
      const variation = item?.variants?.find(
        (variant: any) => variant.id === boxId?.id,
      );

      // Use variation data if exists and has variants, otherwise use item data
      const displayData =
        item?.variants && item?.variants.length > 0 && variation
          ? variation
          : item;

      // Calculate price based on quantity
      const quantity = boxId?.quantity || 1;
      const pricePerItem =
        displayData?.discount_price > 0
          ? displayData?.discount_price
          : displayData?.price;

      if (pricePerItem && quantity) {
        totalPrice += pricePerItem * quantity;
      }
    }

    return totalPrice;
  }

  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleBackSearchHeader hasSearch Title="جمع البوكس بنفسك" />
        <SelectBoxSlider4 width={'105%'} style={styles.SelectProductsSlider} />
        <View style={styles.divider} />
        <Text style={styles.BoxTitle}>المنتجات</Text>
        <FlatList
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{height: 25}} />}
          style={{marginBottom: 25}}
          data={BoxData}
          renderItem={({item, index}) => <BoxItems index={index} item={item} />}
        />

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
                      (CalcuteBoxTotal2(BoxData, BoxIds) *
                        res?.payload?.data?.percentage) /
                        100,
                    );
                  } else {
                    CalcuteBoxTotal2(BoxData, BoxIds) <
                    PromoValue?.minimum_spend
                      ? (dispatch(
                          AppSlice.changeAppMessage(
                            `الحد الأدنى ${PromoValue?.minimum_spend} جنيه مصري لهذا الكود`,
                          ),
                        ),
                        dispatch(AppSlice.changeAppHasError(true)))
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
        {data?.wrap && (
          <View>
            <Text style={styles.BoxTitle}>طريقة التغليف</Text>
            <View style={styles.RowBetween2}>
              {data.wrap.image && (
                <View style={styles.ImageContainer}>
                  <Image source={{uri: data.wrap.image}} style={styles.Image} />
                </View>
              )}
              <View style={{flex: 1}}>
                <Text style={styles.MainTitle}>{data.wrap.name}</Text>
                <Text
                  style={[
                    styles.TotalAmount,
                    {
                      marginTop: -10,
                    },
                  ]}>
                  {data.wrap.price} جنية
                </Text>
              </View>
            </View>
          </View>
        )}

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
          {BoxData?.length > 0 && (
            <DetailLine Title={'عدد المنتجات'} Value={BoxData?.length} />
          )}
          {CalcuteBoxTotal2(BoxData, BoxIds) > 0 && (
            <DetailLine
              Title={'سعر البوكسات'}
              Value={`${CalcuteBoxTotal2(BoxData, BoxIds)?.toFixed(2)} جنية`}
            />
          )}
          {totalDiscount > 0 && (
            <DetailLine
              Title={'الخصومات'}
              Value={`- ${totalDiscount?.toFixed(2)} جنية`}
            />
          )}
          {price > 0 && (
            <DetailLine Title={'سعر التغليف'} Value={`${price} جنية`} />
          )}
          {(data?.type == 1
            ? data?.gift_address?.area?.price
            : UserData?.main_address?.area?.price) > 0 && (
            <DetailLine
              Title={'رسوم التوصيل'}
              Value={`${
                data?.type == 1
                  ? data?.gift_address?.area?.price
                  : UserData?.main_address?.area?.price
              } جنية`}
            />
          )}
          {/* <DetailLine Title={'رسوم التوصيل'} Value={`+ ${user?.main_address?.area?.price} جنية`} /> */}
          <DashedLine style={{marginVertical: 20}} />

          <View style={styles.RowBetween}>
            <Text style={styles.TotalAmount}>{`${
              CalcuteBoxTotal2(BoxData, BoxIds) +
              UserData?.main_address?.area?.price +
              price -
              totalDiscount
            } جنية`}</Text>
            <Text style={styles.TotalTitle}>السعر الاجمالي</Text>
          </View>
        </View>
        <Text style={styles.BoxTitle}>تحب تدفع ازاي؟</Text>
        <TouchableOpacity
          onPress={() => setPaymentMethod(1)}
          style={
            paymentMethod != 1 ? styles.PaymentCard : styles.ActivePaymentCard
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
            paymentMethod != 2 ? styles.PaymentCard : styles.ActivePaymentCard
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
      </ScrollView>
      <View style={styles.BottomConatiner}>
        {/*  <View style={styles.BottomTitleContainer}>
          <Text style={styles.numTitle}>اجمالى سعر البوكس</Text>
          <View style={styles.numContainer}>
            <Text style={styles.num}>{CalcuteBoxTotal(BoxData,[])} جنية</Text>
          </View>
          <Text style={styles.numTitle}>منتجات داخل البوكس</Text>
          <View style={styles.numContainer}>
            <Text style={styles.num}>{BoxData?.length}</Text>
          </View>
        </View> */}
        <View style={styles.ButtonContainer}>
          <Button
            Title="السابق"
            onPress={() => {
              navigation.goBack();
            }}
            style={{width: '47%', backgroundColor: '#E0E0E0'}}
          />
          <Button
            load={addLoader}
            Title="دفع"
            onPress={() => {
              _AddToOrder();
            }}
            style={{width: '47%'}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CustomBoxeReciptScreen;
