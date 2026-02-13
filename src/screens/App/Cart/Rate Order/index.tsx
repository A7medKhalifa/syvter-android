import {
  View,
  ScrollView,
  TextInput,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  Text,
} from 'react-native';
import React, {useEffect} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackHeader from 'components/TitleBackHeader';
import Button from 'components/Button';
import DoneModal from './components/DoneModal';
import Card from '../Order Details/components/Card';
import {
  Close,
  RatingText,
  RatingReels,
  RecordVideoReels,
  UploadVideoReels,
  DeleteReel,
  RatingReelsOnly,
  RatingTextOnly,
} from 'assets/svgs';
import {
  generateRandomNumbers,
  pickImageFromGallary,
  pickVideoFromGallary,
  recordVideoFromGallary,
} from 'theme/HF';
import {AirbnbRating} from 'react-native-ratings';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import AppSlice from 'store/app';
import ProgressBar from 'screens/App/Create Own Box/List Options/components/Progress';
import {Colors} from 'theme/colors';
import GeneralThunks from 'store/general/thunks';
import GeneralSlice, {selectFile} from 'store/general';
import Video from 'react-native-fast-video';
import RNFS from 'react-native-fs';

const RateBoxScreen = () => {
  const {data}: any = useRoute().params;
  const filteredData = data?.filter(
    (item: any) => item.can_rate || item.can_upload,
  );
  console.error(filteredData?.length);

  const {navigate} = useNavigation<any>();
  const dispatch = useAppDispatch();
  const [ind, setInd] = React.useState(0);
  const [value, setValue] = React.useState('');
  const [Images, setImage] = React.useState<any>([]);
  const [media, setMedia] = React.useState<any>();
  const [currentIndex, setCurrentIndex] = React.useState<any>(0);
  const [rateValue, setRateValue] = React.useState<any>(5);
  const [loading, setLoading] = React.useState(false);
  const [load, setLoad] = React.useState(false);
  const [mediaType, setMediaType] = React.useState('gallery');
  const [isVisable, setIsVisable] = React.useState(false);
  const [uploaded, setUploaded] = React.useState(false);
  const [isMore3Min, setIsMore3Min] = React.useState(true);
  const [isLarge3MB, setIsLarge3MB] = React.useState(true);
  const file = useAppSelector(selectFile);

  const handleLoad = async (data: any) => {
    const durationInSeconds = data.duration;
    if (durationInSeconds > 15) {
      if (durationInSeconds > 180) {
        setIsMore3Min(true);
        dispatch(GeneralSlice.changeFile(null));
        setMedia({});
        setUploaded(false);
        dispatch(AppSlice.changeAppHasError(false));
        dispatch(
          AppSlice.changeAppMessage('لا يمكن رفع فيديو اكثر من ٣ دقائق'),
        );
        dispatch(AppSlice.changeAppHasError(true));
      } else {
        const statResult = await RNFS.stat(media?.path);
        const fileSizeInBytes = statResult.size;
        const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
        if (fileSizeInMB > 250) {
          setIsLarge3MB(true);
          dispatch(GeneralSlice.changeFile(null));
          setMedia({});
          setUploaded(false);
          dispatch(AppSlice.changeAppHasError(false));
          dispatch(
            AppSlice.changeAppMessage('لا يمكن رفع فيديو لاكثر من ٣ ميغابايت'),
          );
          dispatch(AppSlice.changeAppHasError(true));
        } else {
          setIsLarge3MB(false);
          setIsMore3Min(false);
        }
      }
    } else {
      setIsMore3Min(true);
      dispatch(GeneralSlice.changeFile(null));
      setMedia({});
      setUploaded(false);
      dispatch(AppSlice.changeAppHasError(false));
      dispatch(AppSlice.changeAppMessage('لا يمكن رفع فيديو اقل من ١٥ ثانية'));
      dispatch(AppSlice.changeAppHasError(true));
    }
  };

  const _AddRating = () => {
    setLoading(true);
    const formData: any = new FormData();
    const formDataUploadReel: any = new FormData();
    formData.append('product_id', filteredData[currentIndex].id);
    formData.append('comment', value);
    formData.append('rate', rateValue);
    for (let i = 0; i < Images.length; i++) {
      formData.append(`images[${i}]`, {
        uri: Images[i]?.sourceURL,
        type: Images[i]?.mime,
        name: Images[i]?.filename,
      });
    }

    formDataUploadReel.append('product_id', filteredData[currentIndex].id);
    formDataUploadReel.append('media', file);

    ind == 0
      ? dispatch(AppThunks.doRateProduct(formData)).then((res: any) => {
          setLoading(false);
          if (res?.payload?.status == 1) {
            dispatch(AppSlice.changeAppMessage(res.payload.message));
            dispatch(AppSlice.changeAppHasError(false));
            setInd(0);
            setValue('');
            currentIndex == filteredData?.length - 1
              ? setIsVisable(true)
              : setCurrentIndex((i: number) => i + 1);
          }
        })
      : dispatch(AppThunks.doUploadRateReel(formDataUploadReel)).then(
          (res: any) => {
            setLoading(false);
            if (res?.payload?.status == 1) {
              dispatch(AppSlice.changeAppMessage(res.payload.message));
              dispatch(AppSlice.changeAppHasError(false));
              setInd(0);
              dispatch(GeneralSlice.changeFile(null));
              setMedia({});
              setValue('');
              setUploaded(false);
              currentIndex == filteredData?.length - 1
                ? setIsVisable(true)
                : setCurrentIndex((i: number) => i + 1);
            }
          },
        );
  };
  useEffect(() => {
    const formData2: any = new FormData();
    formData2.append(`file`, {
      uri: media?.uri,
      type: media?.type,
      name: media?.name,
    });

    uploaded && setLoad(true);
    uploaded &&
      dispatch(GeneralThunks.doUploadFile(formData2)).then(() =>
        setLoad(false),
      );
  }, [uploaded]);

  useEffect(() => {
    setTimeout(() => {
      if (
        media?.filename != undefined &&
        isMore3Min == false &&
        isLarge3MB == false
      ) {
        navigate('Trimmer', {
          media: media,
          setMedia,
          setUploaded,
        });
      }
    }, 200);
  }, [media, isLarge3MB, isMore3Min]);

  useEffect(() => {
    if (
      filteredData[currentIndex].can_upload == true &&
      filteredData[currentIndex].can_rate == false
    ) {
      setInd(1);
    } else {
      setInd(0);
    }
  }, [filteredData, currentIndex]);
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <DoneModal isVisible={isVisable} setIsVisable={setIsVisable} />
      <TitleBackHeader Title="اضافة التقييم على المنتجات" />
      <>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TouchableOpacity
            onPress={() => {
              setInd(0);
            }}
            activeOpacity={0.8}
            style={styles.fakeRight}
          />
          <TouchableOpacity
            onPress={() => {
              setInd(1);
            }}
            activeOpacity={0.8}
            style={styles.fakeLeft}
          />
          {filteredData[currentIndex].can_upload == true &&
          filteredData[currentIndex].can_rate == false ? (
            <RatingReelsOnly style={styles.RatingText} width={'100%'} />
          ) : filteredData[currentIndex].can_upload == false &&
            filteredData[currentIndex].can_rate == true ? (
            <RatingTextOnly style={styles.RatingText} width={'100%'} />
          ) : ind == 0 ? (
            <RatingText style={styles.RatingText} width={'100%'} />
          ) : (
            <RatingReels style={styles.RatingText} width={'100%'} />
          )}

          <Card item={filteredData[currentIndex]} />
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
          {ind == 0 ? (
            <>
              <View style={styles.StarsContainer}>
                <AirbnbRating
                  defaultRating={rateValue}
                  onFinishRating={value => setRateValue(value)}
                  size={40}
                  count={5}
                  reviewSize={40}
                  showRating={false}
                  isDisabled={false}
                  starContainerStyle={{
                    width: 250,
                    justifyContent: 'space-between',
                    direction: 'rtl',
                  }}
                />
              </View>
              <TextInput
                style={styles.input}
                placeholder="اضافة تعليق عن المنتج .."
                value={value}
                onChangeText={text => setValue(text)}
                multiline={true}
                underlineColorAndroid="transparent"
                maxLength={400}
              />
              <Text style={styles.Count}>{`${value?.length} / 400`}</Text>
              <FlatList
                horizontal={true}
                data={Images}
                style={{direction: 'rtl'}}
                ItemSeparatorComponent={() => <View style={{width: 12}} />}
                renderItem={({item, index}) => (
                  <ImageBackground
                    source={{uri: item?.sourceURL}}
                    imageStyle={styles.imageStyle}
                    style={styles.RatingImage}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => {
                        let arr = [...Images];
                        arr?.splice(index, 1);
                        setImage(arr);
                      }}
                      style={styles.CloseButton}>
                      <Close stroke="#fff" height={30} width={30} />
                    </TouchableOpacity>
                  </ImageBackground>
                )}
              />
              {Images?.length == 0 && (
                <Button
                  NotFill
                  Title="ارفاق صور"
                  onPress={() => {
                    pickImageFromGallary(setImage, true, 6);
                  }}
                />
              )}
              <Text style={styles.Count}>{`${Images?.length} / 6`}</Text>
            </>
          ) : (
            <>
              <View style={styles.RowBettwen2}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    dispatch(GeneralSlice.changeFile(null));
                    setMedia({});
                    setMediaType('record');
                    recordVideoFromGallary(dispatch, setMedia, setLoad, true);
                  }}
                  style={[
                    styles.MediaButtonContainer,
                    {
                      borderColor:
                        (uploaded
                          ? media?.uri != undefined
                          : media?.filename != undefined) &&
                        mediaType == 'record'
                          ? '#12D18E'
                          : Colors.primary,
                      paddingVertical:
                        (uploaded
                          ? media?.uri != undefined
                          : media?.filename != undefined) &&
                        mediaType == 'record'
                          ? 10
                          : 20,
                    },
                  ]}>
                  {(uploaded
                    ? media?.uri != undefined
                    : media?.filename != undefined) && mediaType == 'record' ? (
                    <DeleteReel
                      onPress={() => {
                        dispatch(GeneralSlice.changeFile(null));
                        setUploaded(false);
                        setMedia({});
                      }}
                    />
                  ) : (
                    <RecordVideoReels />
                  )}

                  <Text style={styles.MediaButtonText}>تصوير ريلز جديد</Text>
                  {load && mediaType == 'record' ? (
                    <ProgressBar
                      targetNumber={100}
                      duration={1}
                      stopPercentages={generateRandomNumbers()}
                      pauseDurations={[1000, 1000]} // Pause durations between each stop
                    />
                  ) : (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) &&
                    mediaType == 'record' ? (
                    <Text style={styles.MediaButtonTextSuccess}>
                      تم تحميل الفيديو
                    </Text>
                  ) : (
                    <>
                      <Text style={styles.MediaButtonText2}>
                        . حجم الفيديو حد اقصي 3 دقائق
                      </Text>
                    </>
                  )}
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    dispatch(GeneralSlice.changeFile(null));
                    setMedia({});
                    setMediaType('gallery');
                    pickVideoFromGallary(dispatch, setMedia, setLoad, true);
                  }}
                  style={[
                    styles.MediaButtonContainer,
                    {
                      borderColor:
                        (uploaded
                          ? media?.uri != undefined
                          : media?.filename != undefined) &&
                        mediaType == 'gallery'
                          ? '#12D18E'
                          : Colors.primary,
                      paddingVertical:
                        (uploaded
                          ? media?.uri != undefined
                          : media?.filename != undefined) &&
                        mediaType == 'gallery'
                          ? 10
                          : 20,
                    },
                  ]}>
                  {(uploaded
                    ? media?.uri != undefined
                    : media?.filename != undefined) &&
                  mediaType == 'gallery' ? (
                    <DeleteReel
                      onPress={() => {
                        dispatch(GeneralSlice.changeFile(null));
                        setUploaded(false);
                        setMedia({});
                      }}
                    />
                  ) : (
                    <UploadVideoReels />
                  )}
                  <Text style={styles.MediaButtonText}>
                    رفع فيديو من الهاتف
                  </Text>
                  {load && mediaType == 'gallery' ? (
                    <ProgressBar
                      targetNumber={100}
                      duration={1}
                      stopPercentages={generateRandomNumbers()}
                      pauseDurations={[1000, 1000]} // Pause durations between each stop
                    />
                  ) : (uploaded
                      ? media?.uri != undefined
                      : media?.filename != undefined) &&
                    mediaType == 'gallery' ? (
                    <Text style={styles.MediaButtonTextSuccess}>
                      تم تحميل الفيديو
                    </Text>
                  ) : (
                    <>
                      <Text style={styles.MediaButtonText2}>
                        . حجم الفيديو حد اقصي 3 دقائق
                      </Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
              <Text style={styles.ReelsCondetion}>
                نرجو منكم عدم نشر محتوى ينتهك الحقوق أو يحتوي على مواد غير لائقة
                . بالتعاون معكم في الالتزام بالأنظمة، نحافظ على سلامة حساباتكم
                وتجنب الإجراءات القانونية وتحسين تجربة المستخدم .
              </Text>
            </>
          )}

          <View style={{height: 40}} />
        </ScrollView>
        <View style={styles.BottomButtonsContainer}>
          <Button
            disabled={ind == 1 && file == null}
            load={loading}
            Title="ارسال"
            onPress={() => {
              _AddRating();
            }}
          />
        </View>
      </>
    </SafeAreaView>
  );
};

export default RateBoxScreen;
