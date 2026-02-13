import {View, Text, FlatList, ScrollView, Linking} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackHeader from 'components/TitleBackHeader';
import Card from './components/Card';
import {
  ActiveExecutedRequest,
  ActiveShippedRequest,
  DashedLine,
  DeActiveExecutedRequest,
  DeActiveShippedRequest,
  ProcessRequest,
  ShippingLocation,
  WhatsappFrame,
  FailedShippedRequest,
} from 'assets/svgs';
import Button from 'components/Button';
import CancelModal from './components/CancelModal';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation, useRoute} from '@react-navigation/native';
import {selectAddresses, selectDone, selectSingleOrder} from 'store/app';
import {CalcuteBoxTotal} from 'theme/HF';
import DetailLine from 'screens/App/Cart/Main Cart/Components/DetailLine';
import AppThunks from 'store/app/thunks';

const ReturnOrderDetailScreen = () => {
  const {SelectedArray, data, selectedId}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const SingleOrder = useAppSelector(selectSingleOrder);
  const Addresses = useAppSelector(selectAddresses);
  const Done = useAppSelector(selectDone);
  const [load, setLoad] = React.useState(false);

  React.useEffect(() => {
    Done && navigation.navigate('History', {type: null});
  }, [Done]);

  const SelectedAddress = Addresses.find((obj: any) => obj.id === selectedId);
  const _Submit = () => {
    setLoad(true);
    dispatch(AppThunks.doReturnBox(data)).then(() => {
      dispatch(AppThunks.doGetOrderHistory()).then(() => {
        setLoad(false);
      });
    });
  };
  const PromoVal =
    SingleOrder?.promo_discount == null
      ? 0
      : (SingleOrder?.promo_discount * SelectedArray?.length) /
        SingleOrder?.products?.length;
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <CancelModal isVisible={false} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleBackHeader Title="تفاصيل الطلب" />
        <Text style={styles.sectionTitle}>تفاصيل الطلب</Text>
        <View style={styles.MainDivider} />
        <FlatList
          data={SelectedArray}
          scrollEnabled={false}
          style={{marginTop: 5, flexGrow: 0}}
          ItemSeparatorComponent={() => <View style={styles.MainDivider} />}
          renderItem={({item}) => <Card item={item} disabled />}
        />
        <View style={styles.MainDivider} />

        <Text style={[styles.sectionTitle, {marginTop: 0}]}>
          تفاصيل عنوان تسليم البوكس للمندوب{' '}
        </Text>
        <View style={styles.MainDivider} />
        <View style={[styles.Row, {flexDirection: 'row-reverse'}]}>
          <ShippingLocation />
          <View style={styles.ShippingLocationContainer}>
            <Text style={styles.ShippingLocationTitle}>
              {SelectedAddress?.label}
            </Text>
            <Text numberOfLines={1} style={styles.ShippingLocationDescription}>
              {SelectedAddress?.country?.name}, {SelectedAddress?.city?.name},{' '}
              {SelectedAddress?.area?.name}, {SelectedAddress?.details}{' '}
            </Text>
          </View>
        </View>
        <View style={styles.MainDivider} />
        <Text style={[styles.sectionTitle, {marginTop: 0}]}>
          حسابك البنكي ( نقوم بعملية ارجاع الفلوس الى حسابك البنكي في فتره من 3
          ايام الى 14 يوم حسب البنك التابع للبطاقة
        </Text>
        <View style={styles.MainDivider} />
        <View style={styles.DetailsContainer}>
          <DetailLine Title={'عدد البوكسات'} Value={SelectedArray?.length} />
          <DetailLine
            Title={'سعر البوكسات'}
            Value={`${CalcuteBoxTotal(SelectedArray, [])} جنية`}
          />
          <DetailLine Title={'الخصومات'} Value={`- ${PromoVal} جنية`} />
          <DetailLine
            Title={'رسوم التوصيل'}
            Value={`${SingleOrder?.address?.area?.price} جنية`}
          />
          <DashedLine style={{marginVertical: 20}} />
          <View style={styles.RowBetween}>
            <Text style={styles.TotalAmount}>
              {CalcuteBoxTotal(SelectedArray, []) +
                SingleOrder?.address?.area?.price -
                PromoVal}{' '}
              جنية
            </Text>
            <Text style={styles.TotalTitle}>السعر الاجمالي</Text>
          </View>
        </View>
        <WhatsappFrame
          onPress={() => {
            Linking.openURL('whatsapp://send?text=hello&phone=01273564321');
          }}
          width={'100%'}
        />
        <View style={{height: 50}} />
      </ScrollView>
      <View style={styles.BottomButtonsContainer}>
        <Button
          load={load}
          Title="طلب الارجاع"
          onPress={() => {
            _Submit();
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default ReturnOrderDetailScreen;
