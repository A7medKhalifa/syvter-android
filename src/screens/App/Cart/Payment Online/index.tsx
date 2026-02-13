import React, {useEffect} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import WebView from 'react-native-webview';
import {styles} from './styles';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppSlice, {selectAdded} from 'store/app';
import AppThunks from 'store/app/thunks';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {BackHandler, View} from 'react-native';
import DeviceInfo from 'react-native-device-info';
import SuccessPay from 'screens/App/Gifts/Free Cart/Components/SuccessPay';
import TitleBackHeader from 'components/TitleBackHeader';

const PaymentOnlineScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Added = useAppSelector(selectAdded);
  const {amount, hash, orderId}: any = useRoute().params;
  const [isVisible, setIsvisible] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [load, setLoad] = React.useState(false);
  function handleBackButtonClick() {
    navigation.replace('Cart');
    return true;
  }

  useEffect(() => {
    dispatch(AppSlice.changeisDone(false));
  }, []);
  const hasNotch = DeviceInfo.hasNotch();
  return (
    <>
      <SafeAreaView edges={['top']} style={styles.SafeAreaView}>
        <SuccessPay isVisible={Added} />
        <TitleBackHeader
          onPress={() => navigation.replace('App')}
          Title="الدفع"
        />
        <WebView
          scrollEnabled={false}
          startInLoadingState={true}
          renderLoading={() => (
            <LottieView autoPlay source={BigLoader} style={styles.Lottie} />
          )}
          style={styles.WebView}
          omStorageEnabled={true}
          onNavigationStateChange={state => {
            if (state.url.includes('paymentStatus=SUCCESS')) {
              dispatch(
                AppThunks.doSuccessPaymentOnline({
                  code: orderId,
                }),
              ).then(() => {
                setSuccess(true);
                setIsvisible(true);
              });
            } else if (state.url.includes('paymentStatus=FAILURE')) {
              setSuccess(false);
              setIsvisible(true);
            }
          }}
          source={{ uri: `https://checkout.kashier.io/?merchantId=MID-26016-499&&merchantRedirect=https://savter.coresync-eg.com&mode=live&enable3DS=true&display=ar&orderId=${orderId}&amount=${amount}&allowedMethods=card&currency=EGP&hash=${hash}&type=external&&brandColor= #CF3736` }}
          ></WebView>
        <View style={[styles.Fake, {top: hasNotch ? 140 : 80}]} />
      </SafeAreaView>
    </>
  );
};

export default PaymentOnlineScreen;
