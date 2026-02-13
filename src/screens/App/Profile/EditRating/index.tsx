import {
  View,
  Text,
  TextInput,
  FlatList,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import TitleBackHeader from 'components/TitleBackHeader';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import Card from 'screens/App/Cart/Order Details/components/Card';
import {AirbnbRating} from 'react-native-ratings';
import {Close} from 'assets/svgs';
import Button from 'components/Button';
import {pickImageFromGallary} from 'theme/HF';
import {useAppDispatch} from 'store/store';
import GeneralThunks from 'store/general/thunks';
import AppSlice from 'store/app';
import AppThunks from 'store/app/thunks';

const EditRatingScreen = () => {
  const {data}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const [rateValue, setRateValue] = React.useState<any>(data?.rate);
  const [value, setValue] = React.useState<any>(data?.comment);
  const [odlImages, setOldImages] = React.useState<any>(data?.images);
  const [newImages, setNewImages] = React.useState<any>([]);
  const [load, setLoad] = React.useState<any>(false);

  const _EditRating = () => {
    setLoad(true);
    const formData: any = new FormData();
    formData.append('_method', 'PATCH');
    formData.append('comment', value);
    formData.append('rate', rateValue);
    for (let i = 0; i < odlImages.length; i++) {
      formData.append(`old_images[${i}]`, odlImages[i]);
    }
    for (let i = 0; i < newImages.length; i++) {
      formData.append(`images[${i}]`, {
        uri: newImages[i]?.sourceURL,
        type: newImages[i]?.mime,
        name: newImages[i]?.filename,
      });
    }

    dispatch(
      AppThunks.doEditRate({
        id: data?.id,
        data: formData,
      }),
    ).then((res: any) => {
      setLoad(false);
      if (res?.payload?.status == 1) {
        dispatch(GeneralThunks.doGetAllRatings()).then(() => {
          dispatch(AppSlice.changeAppMessage(res.payload.message));
          dispatch(AppSlice.changeAppHasError(false));
          navigation.goBack();
        });
      }
    });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <TitleBackHeader Title="تعديل التقييم علي المنتج" />
      <View style={{height: 40}} />
      <Card item={data?.product} edit />
      <ScrollView showsVerticalScrollIndicator={false}>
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
        <ScrollView
          showsHorizontalScrollIndicator
          horizontal
          style={{flexDirection: 'row', direction: 'rtl'}}>
          <FlatList
            scrollEnabled={false}
            horizontal={true}
            data={odlImages}
            style={{direction: 'rtl'}}
            ItemSeparatorComponent={() => <View style={{width: 12}} />}
            renderItem={({item, index}) => (
              <ImageBackground
                source={{uri: item}}
                imageStyle={styles.imageStyle}
                style={styles.RatingImage}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    let arr = [...odlImages];
                    arr?.splice(index, 1);
                    setOldImages(arr);
                  }}
                  style={styles.CloseButton}>
                  <Close stroke="#fff" height={30} width={30} />
                </TouchableOpacity>
              </ImageBackground>
            )}
          />
          <FlatList
            scrollEnabled={false}
            horizontal={true}
            data={newImages}
            style={{direction: 'rtl', marginLeft: 12}}
            ItemSeparatorComponent={() => <View style={{width: 12}} />}
            renderItem={({item, index}) => (
              <ImageBackground
                source={{uri: item?.path}}
                imageStyle={styles.imageStyle}
                style={styles.RatingImage}>
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    let arr = [...newImages];
                    arr?.splice(index, 1);
                    setNewImages(arr);
                  }}
                  style={styles.CloseButton}>
                  <Close stroke="#fff" height={30} width={30} />
                </TouchableOpacity>
              </ImageBackground>
            )}
          />
        </ScrollView>

        {newImages?.length == 0 && (
          <Button
            NotFill
            Title="ارفاق صور"
            onPress={() => {
              pickImageFromGallary(
                setNewImages,
                true,
                6 - newImages?.concat(odlImages)?.length,
              );
            }}
          />
        )}
        <Text style={styles.Count}>{`${
          newImages?.concat(odlImages)?.length
        } / 6`}</Text>
      </ScrollView>
      <View style={styles.BottomButtonsContainer}>
        <Button
          load={load}
          Title="ارسال"
          onPress={() => {
            _EditRating();
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default EditRatingScreen;
