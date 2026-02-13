import {View, Text, FlatList, ScrollView} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackSearchHeader from 'components/TitleBackSearchHeader';
import {SelectBoxSlider2} from 'assets/svgs';
import Button from 'components/Button';
import BoxType from './components/BoxType';
import {useAppDispatch, useAppSelector} from 'store/store';
import {
  selectCustomBoxData,
  selectCustomBoxIds,
  selectGiftWraps,
} from 'store/general';
import {CalcuteBoxTotal} from 'theme/HF';
import GeneralThunks from 'store/general/thunks';
import {useNavigation} from '@react-navigation/native';

const ListWrapsScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const [selectedInd, setselectedInd] = React.useState(0);
  const BoxData = useAppSelector(selectCustomBoxData);
  const BoxIds = useAppSelector(selectCustomBoxIds);
  const GiftWraps = useAppSelector(selectGiftWraps);
  const [load, setLoad] = React.useState(false);
  React.useEffect(() => {
    dispatch(GeneralThunks.doGetGiftCards());
    dispatch(GeneralThunks.doGetGiftWraps());
  }, []);

  const _doCreateBox = () => {
    setLoad(true);
    dispatch(GeneralThunks.doCreateBox(BoxIds)).then((res: any) => {
      console.error(res?.payload);
      setLoad(false);
      navigation.navigate('ListOptions', {
        data: res?.payload?.data?.products,
        GiftWrap: GiftWraps[selectedInd],
        price: GiftWraps[selectedInd]?.price,
      });
    });
  };

  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleBackSearchHeader hasSearch Title="جمع البوكس بنفسك" />
        <SelectBoxSlider2 width={'105%'} style={styles.SelectProductsSlider} />
        <View style={styles.divider} />
        <Text style={styles.MainTitle}>اختيار الصندوق فى التغليف</Text>
        <FlatList
          scrollEnabled={false}
          ItemSeparatorComponent={() => <View style={{height: 25}} />}
          style={{paddingBottom: 40, marginTop: 10, paddingTop: 10}}
          data={GiftWraps}
          renderItem={({index, item}) => (
            <BoxType
              item={item}
              custom={true}
              index={index}
              selectedInd={selectedInd}
              setselectedInd={setselectedInd}
            />
          )}
        />
      </ScrollView>
      <View style={styles.BottomConatiner}>
        {/* <View style={styles.BottomTitleContainer}>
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
            style={{
              width: '47%',
              backgroundColor: '#E0E0E0',
            }}
          />
          <Button
            load={load}
            Title="التالى"
            onPress={() => {
              _doCreateBox();
            }}
            style={{width: '47%'}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ListWrapsScreen;
