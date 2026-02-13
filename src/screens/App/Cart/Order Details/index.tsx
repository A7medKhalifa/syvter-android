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
import DetailLine from '../Main Cart/Components/DetailLine';
import Button from 'components/Button';
import CancelModal from './components/CancelModal';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import {useNavigation, useRoute} from '@react-navigation/native';
import {selectDone, selectReOrderd, selectSingleOrder} from 'store/app';
import {CalcuteTotal, ShortFormatInArabic} from 'theme/HF';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';

const OrderDetailScreen = () => {
  const {id, type}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const SingleOrder = useAppSelector(selectSingleOrder);
  const Done = useAppSelector(selectDone);
  const Added = useAppSelector(selectReOrderd);
  const [loading, setLoading] = React.useState(true);
  const [load, setLoad] = React.useState(false);
  const [reOrderLoad, setReOrderLoad] = React.useState(false);

  console.error(SingleOrder);
  
  React.useEffect(() => {
    Done && navigation.navigate('History');
  }, [Done]);

  React.useEffect(() => {
    Added && navigation.navigate('Cart');
  }, [Added]);
  React.useEffect(() => {
    setLoading(true);
    type == 'return'
      ? dispatch(AppThunks.doGetSingleReturnsBox(id)).then(() =>
          setLoading(false),
        )
      : dispatch(AppThunks.doGetSingleOrderHistory(id)).then(() =>
          setLoading(false),
        );
  }, [id]);

  const Cancle = () => {
    setLoad(true);
    dispatch(AppThunks.doCancleOrder(id)).then(() => {
      setLoad(false);
    });
  };

  const CancleReturn = () => {
    setLoad(true);
    dispatch(AppThunks.doCancleReturn(id)).then(() => {
      setLoad(false);
    });
  };

  const reOrder = () => {
    setReOrderLoad(true);
    dispatch(AppThunks.doReOrder(id)).then(() => {
      setReOrderLoad(false);
    });
  };
  const canRateOrUpload = SingleOrder?.products?.some(
    (item: any) => item.can_rate || item.can_upload,
  );
  

  return loading ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <CancelModal isVisible={false} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleBackHeader Title="تفاصيل الطلب" />
        <Text style={styles.sectionTitle}>تفاصيل الطلب</Text>
        <View style={styles.MainDivider} />
        <FlatList
          data={SingleOrder?.products}
          scrollEnabled={false}
          style={{marginTop: 5, flexGrow: 0}}
          ItemSeparatorComponent={() => <View style={styles.MainDivider} />}
          renderItem={({item}) => (
            <Card disabled={item?.name?.includes('customized')} item={item} />
          )}
        />
        {SingleOrder?.status != 3 && canRateOrUpload && (
          <Button
            NotFill
            Title="تقييم البوكسات"
            onPress={() => {
              navigation?.navigate('Rate', {data: SingleOrder?.products});
            }}
            style={styles.RateButton}
          />
        )}
        <View style={styles.RowBetween}>
          <Text style={styles.OrderNumber}>{SingleOrder?.code}</Text>
          <Text style={styles.sectionTitle}>رقم الطلب</Text>
        </View>
        <View style={styles.MainDivider} />

        {/* /////////////////////////////////////////  */}
        {type == 'return' ? (
          <>
            <View style={[styles.RowBetween, {marginBottom: 15}]}>
              <Text style={styles.DoneLeftProcessText}>
                {SingleOrder?.status_history
                  ? ShortFormatInArabic(
                      SingleOrder?.status_history[0]?.created_at,
                    )
                  : null}
              </Text>
              <View style={styles.Row}>
                <Text style={styles.DoneProcess}>نقوم بمعالجة الطلب</Text>
                <ProcessRequest />
              </View>
            </View>
            {SingleOrder?.status == 5 ? (
              <View style={[styles.RowBetween, {marginBottom: 10}]}>
                <Text style={styles.failedLeftProcessText}>
                  {ShortFormatInArabic(
                    SingleOrder?.status_history[1]?.created_at,
                  )}
                </Text>
                <View style={styles.Row}>
                  <Text style={styles.FailedProcess}>تم الغاء الطلب</Text>
                  <FailedShippedRequest />
                </View>
              </View>
            ) : SingleOrder?.status == 4 ? (
              <View style={[styles.RowBetween, {marginBottom: 10}]}>
                <Text style={styles.failedLeftProcessText}>
                  {ShortFormatInArabic(
                    SingleOrder?.status_history[1]?.created_at,
                  )}
                </Text>
                <View style={styles.Row}>
                  <Text style={styles.FailedProcess}>فشل استلام الطلب</Text>
                  <FailedShippedRequest />
                </View>
              </View>
            ) : (
              <>
                <View style={[styles.RowBetween, {marginBottom: 15}]}>
                  <Text
                    style={
                      SingleOrder?.status > 0
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 0
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[1]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 0
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      موعد استلام البوكس
                    </Text>
                    {SingleOrder?.status > 0 ? (
                      <ActiveExecutedRequest />
                    ) : (
                      <DeActiveExecutedRequest />
                    )}
                  </View>
                </View>
                <View style={[styles.RowBetween, {marginBottom: 15}]}>
                  <Text
                    style={
                      SingleOrder?.status > 1
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 1
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[2]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 1
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      مراجعة محتويات البوكس
                    </Text>
                    {SingleOrder?.status > 1 ? (
                      <ActiveShippedRequest />
                    ) : (
                      <DeActiveShippedRequest />
                    )}
                  </View>
                </View>
                <View style={[styles.RowBetween, {marginBottom: 10}]}>
                  <Text
                    style={
                      SingleOrder?.status > 2
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 2
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[3]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 2
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      ارجاع الفلوس الى حسابك البنكي
                    </Text>
                    {SingleOrder?.status > 2 ? (
                      <ActiveShippedRequest />
                    ) : (
                      <DeActiveShippedRequest />
                    )}
                  </View>
                </View>
              </>
            )}
          </>
        ) : (
          <>
            <View style={[styles.RowBetween, {marginBottom: 15}]}>
              <Text style={styles.DoneLeftProcessText}>
                {SingleOrder?.status_history
                  ? ShortFormatInArabic(
                      SingleOrder?.status_history[0]?.created_at,
                    )
                  : null}
              </Text>
              <View style={styles.Row}>
                <Text style={styles.DoneProcess}>نقوم بمعالجة الطلب</Text>
                <ProcessRequest />
              </View>
            </View>
            {SingleOrder?.status == 4 ? (
              <View style={[styles.RowBetween, {marginBottom: 10}]}>
                <Text style={styles.failedLeftProcessText}>
                  {ShortFormatInArabic(
                    SingleOrder?.status_history[1]?.created_at,
                  )}
                </Text>
                <View style={styles.Row}>
                  <Text style={styles.FailedProcess}>فشل استلام الطلب</Text>
                  <FailedShippedRequest />
                </View>
              </View>
            ) : (
              <>
                <View style={[styles.RowBetween, {marginBottom: 15}]}>
                  <Text
                    style={
                      SingleOrder?.status > 0
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 0
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[1]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 0
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      تم تنفيذ الطلب
                    </Text>
                    {SingleOrder?.status > 0 ? (
                      <ActiveExecutedRequest />
                    ) : (
                      <DeActiveExecutedRequest />
                    )}
                  </View>
                </View>
                <View style={[styles.RowBetween, {marginBottom: 15}]}>
                  <Text
                    style={
                      SingleOrder?.status > 1
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 1
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[2]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 1
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      تم شحن الطلب
                    </Text>
                    {SingleOrder?.status > 1 ? (
                      <ActiveShippedRequest />
                    ) : (
                      <DeActiveShippedRequest />
                    )}
                  </View>
                </View>
                <View style={[styles.RowBetween, {marginBottom: 10}]}>
                  <Text
                    style={
                      SingleOrder?.status > 2
                        ? styles.DoneLeftProcessText
                        : styles.LeftProcessText
                    }>
                    {SingleOrder?.status > 2
                      ? ShortFormatInArabic(
                          SingleOrder?.status_history[3]?.created_at,
                        )
                      : 'نقوم بمعالجة الطلب'}
                  </Text>
                  <View style={styles.Row}>
                    <Text
                      style={
                        SingleOrder?.status > 2
                          ? styles.DoneProcess
                          : styles.NotDoneProcess
                      }>
                      تم توصيل الطلب بنجاح
                    </Text>
                    {SingleOrder?.status > 2 ? (
                      <ActiveShippedRequest />
                    ) : (
                      <DeActiveShippedRequest />
                    )}
                  </View>
                </View>
              </>
            )}
          </>
        )}

        {/* /////////////////////////////////////////  */}

        <View style={styles.MainDivider} />
        <Text style={[styles.sectionTitle, {marginTop: 0}]}>
          تفاصيل عنوان الشحن
        </Text>
        <View style={styles.MainDivider} />
        <View style={[styles.Row, {flexDirection: 'row-reverse'}]}>
          <ShippingLocation />
          <View style={styles.ShippingLocationContainer}>
            <Text style={styles.ShippingLocationTitle}>
              {SingleOrder?.address?.label}
            </Text>
            <Text numberOfLines={1} style={styles.ShippingLocationDescription}>
              {SingleOrder?.address?.country?.name},{' '}
              {SingleOrder?.address?.city?.name},{' '}
              {SingleOrder?.address?.area?.name},{' '}
              {SingleOrder?.address?.details}{' '}
            </Text>
          </View>
        </View>
        <View style={styles.MainDivider} />
        <View style={styles.DetailsContainer}>
          <DetailLine
            Title={'عدد البوكسات'}
            Value={SingleOrder?.products?.length}
          />
          <DetailLine
            Title={'سعر البوكسات'}
            Value={`${CalcuteTotal(SingleOrder?.products)} جنية`}
          />
          <DetailLine
            Title={'الخصومات'}
            Value={`- ${
              SingleOrder?.promo_discount == null
                ? 0
                : SingleOrder?.promo_discount
            } جنية`}
          />
          <DetailLine
            Title={'رسوم التوصيل'}
            Value={`+ ${SingleOrder?.address?.area?.price} جنية`}
          />
          <DetailLine
            Title={'رسوم التغليف'}
            Value={`+ ${SingleOrder?.wrap?.price} جنية`}
          />
          <DashedLine style={{marginVertical: 20}} />
          <View style={styles.RowBetween}>
            <Text style={styles.TotalAmount}>
              {type == 'return'
                ? SingleOrder?.refund_amount
                : SingleOrder?.total}{' '}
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
        {type != 'return' ? (
          SingleOrder?.status == 3 ? (
            <>
              <Button
                NotFill
                Title="ارجاع الطلب"
                onPress={() => {
                  navigation.navigate('Return', {data: SingleOrder});
                }}
                style={{width: '47%'}}
              />
              <Button
                load={reOrderLoad}
                Title="اعادة الطلب"
                onPress={() => {
                  reOrder();
                }}
                style={{width: '47%'}}
              />
            </>
          ) : SingleOrder?.status == 4 ? (
            <Button
              load={reOrderLoad}
              Title="اعادة الطلب"
              onPress={() => {
                reOrder();
              }}
            />
          ) : (
            <Button
              Error
              load={load}
              Title="الغاء الطلب"
              onPress={() => {
                Cancle();
              }}
            />
          )
        ) : SingleOrder?.status > 3 ? (
          <></>
        ) : (
          <Button
            Error
            load={load}
            Title="الغاء الطلب"
            onPress={() => {
              CancleReturn();
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default OrderDetailScreen;
