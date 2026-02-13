import {ScrollView, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackSearchHeader from 'components/TitleBackSearchHeader';
import {SelectBoxSlider3} from 'assets/svgs';
import SendTypeCard from './components/SendTimeCard';
import GreatingCard from './components/GreatingCard';
import MediaCard from './components/MediaCard';
import SendTimeCard from './components/SendTypeCard';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {
  selectFile,
  selectGiftCards,
  selectToFriendData,
} from 'store/general';
import {useNavigation, useRoute} from '@react-navigation/native';
import AppSlice from 'store/app';
import AllBanners from './components/AllBannersModal';
import {selectUserData} from 'store/auth';
import Button from 'components/Button';
import RNFS from 'react-native-fs';
import Video from 'react-native-fast-video';

const ListOptionsScreen = () => {
  const {data, GiftWrap, price}: any = useRoute().params;
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const GiftCards = useAppSelector(selectGiftCards);
  const UserData = useAppSelector(selectUserData);
  const FriendData = useAppSelector(selectToFriendData);
  let tomorrow = new Date();
  tomorrow.setUTCDate(tomorrow.getUTCDate() + 3);
  const [CheckedDelivered, setCheckedDelivered] = React.useState(0);
  const [CheckedTime, setCheckedTime] = React.useState(0);
  const [CheckedGreeting, setCheckedGreeting] = React.useState(false);
  const [CheckedMedia, setCheckedMedia] = React.useState(false);
  const [GreetingCardInd, setGreetingCardInd] = React.useState(0);
  const [load, setLoad] = React.useState(false);
  const [date, setDate] = React.useState(tomorrow);
  const [media, setMedia] = React.useState<any>({});
  const [calenderShow, setCalenderShow] = React.useState(false);
  const [GreetingShow, setGreetingShow] = React.useState(false);
  const [uploaded, setUploaded] = React.useState(false);
  const [mediaType, setMediaType] = React.useState('image');

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(AppSlice.changeisDone(false));
      dispatch(GeneralSlice.changeFile(null));
    });
    return RenderFunction;
  }, [navigation]);

  const _DataToSend = {
    type: CheckedDelivered === 0 ? 1 : 0, // 0 Normal, 1: To Friend, 2: Free Rewards
    address_id: CheckedDelivered === 1 ? UserData?.main_address?.id : null, // Nullable if type 1
    gift_address: CheckedDelivered === 1 ? null : FriendData, // Required if type 1
    wrap: GiftWrap, // Nullable
    date_type: CheckedTime === 1 ? 0 : 1, // 0 Normal - 1 Different Date
    date: CheckedTime ? null : date, // nullable, required if date_type: 1
    attachment: CheckedMedia ? 1 : 0, // 0 - 1
    media: media, // nullable - file upload
    gift_card: CheckedGreeting ? 1 : 0, // 0 - 1
    gift_card_id: CheckedGreeting ? GiftCards[GreetingCardInd]?.id : null, // id from array, nullable
    data: data,
  };

  const _AddToOrder = () => {
    if (CheckedDelivered === 1 && UserData?.main_address?.id == null) {
      dispatch(AppSlice.changeAppMessage('من فضلك اضف العنوان الخاص'));
      dispatch(AppSlice.changeAppHasError(true));
    } else if (CheckedDelivered === 0 && FriendData === null) {
      dispatch(AppSlice.changeAppMessage('من فضلك اختار العنوان الخاص بصديقك'));
      dispatch(AppSlice.changeAppHasError(true));
    } else if (CheckedMedia === true && File === null) {
      dispatch(AppSlice.changeAppMessage('من فضلك المرفق الخاص بالبوكس'));
      dispatch(AppSlice.changeAppHasError(true));
    } else {
      navigation.navigate('CustomBoxeRecipt', {data: _DataToSend, price});
    }
  };

  const handleLoad = async (data: any) => {
    const durationInSeconds = data?.duration;
    if (durationInSeconds > 20) {
      if (durationInSeconds > 120) {
        dispatch(GeneralSlice.changeFile(null));
        setMedia({});
        setUploaded(false);
        dispatch(AppSlice.changeAppHasError(false));
        dispatch(
          AppSlice.changeAppMessage('لا يمكن رفع فيديو اكثر من دقيقتين'),
        );
        dispatch(AppSlice.changeAppHasError(true));
      } else {
        const statResult = await RNFS.stat(media?.path);
        const fileSizeInBytes = statResult.size;
        const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
        if (fileSizeInMB > 150) {
          dispatch(GeneralSlice.changeFile(null));
          setMedia({});
          setUploaded(false);
          dispatch(AppSlice.changeAppHasError(false));
          dispatch(
            AppSlice.changeAppMessage('لا يمكن رفع فيديو لاكثر من ٣ ميغابايت'),
          );
          dispatch(AppSlice.changeAppHasError(true));
        }
      }
    } else {
      dispatch(GeneralSlice.changeFile(null));
      setMedia({});
      setUploaded(false);
      dispatch(AppSlice.changeAppMessage('لا يمكن رفع فيديو اقل من ٢٠ ثانية'));
      dispatch(AppSlice.changeAppHasError(true));
    }
  };
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <TitleBackSearchHeader Title="جمع البوكس بنفسك" />
      <SelectBoxSlider3 width={'105%'} style={styles.SelectProductsSlider} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.MainTitle}>التوصيل الى</Text>
        <SendTypeCard
          data={data}
          CheckedDelivered={CheckedDelivered}
          setCheckedDelivered={setCheckedDelivered}
          price={price}
          GiftWrapsId={GiftWrap?.id}
        />
        <View style={{height: 20}} />
        {GiftCards?.length > 0 && (
          <GreatingCard
            setGreetingCardInd={setGreetingCardInd}
            GreetingCardInd={GreetingCardInd}
            CheckedGreeting={CheckedGreeting}
            setCheckedGreeting={setCheckedGreeting}
          />
        )}
        {GiftCards?.length > 0 && <View style={{height: 20}} />}
        <MediaCard
          load={load}
          setLoad={setLoad}
          media={media}
          setMedia={setMedia}
          CheckedMedia={CheckedMedia}
          setCheckedMedia={setCheckedMedia}
          uploaded={uploaded}
          setUploaded={setUploaded}
          setMediaType={setMediaType}
          mediaType={mediaType}
        />
        <View style={{height: 20}} />
        <Text style={styles.MainTitle}>ميعاد تسليم الهدية</Text>
        <SendTimeCard
          setCalenderShow={setCalenderShow}
          calenderShow={calenderShow}
          date={date}
          setDate={setDate}
          CheckedTime={CheckedTime}
          setCheckedTime={setCheckedTime}
        />
        <View style={{height: 40}} />
        <AllBanners
          isVisible={GreetingShow}
          setIsVisible={setGreetingShow}
          setGreetingCardInd={setGreetingCardInd}
          GreetingCardInd={GreetingCardInd}
        />
      </ScrollView>
      <View style={styles.ButtonContainer}>
        <Button
          Title="السابق"
          onPress={() => {
            navigation.goBack();
          }}
          style={{
            width: '47%',
            backgroundColor: '#E0E0E0',
          }}
        />
        <Button
          disabled={load}
          Title="التالى"
          onPress={() => {
            _AddToOrder();
          }}
          style={{width: '47%'}}
        />
      </View>

      {media?.path && (
        <Video
          source={{
            uri: uploaded ? media?.uri : media?.path,
          }}
          onLoad={(uploaded ? media?.uri : media?.path) && handleLoad}
          muted
          style={{height: 0.1, width: 0.1}}
        />
      )}
    </SafeAreaView>
  );
};

export default ListOptionsScreen;
