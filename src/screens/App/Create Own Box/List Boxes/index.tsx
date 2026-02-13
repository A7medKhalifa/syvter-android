import {View, Text, FlatList, ScrollView} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackSearchHeader from 'components/TitleBackSearchHeader';
import {SelectBoxSlider} from 'assets/svgs';
import Button from 'components/Button';
import BoxItem from 'components/SecBoxItem';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectCustomBoxData, selectCustomBoxIds} from 'store/general';
import {CalcuteBoxTotal} from 'theme/HF';
import GeneralThunks from 'store/general/thunks';
import {useNavigation} from '@react-navigation/native';

const ListBoxesScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const BoxData = useAppSelector(selectCustomBoxData);
  const CustomBoxIds = useAppSelector(selectCustomBoxIds);
  React.useEffect(() => {
    dispatch(GeneralThunks.doGetGiftCards());
    dispatch(GeneralThunks.doGetGiftWraps());
  }, []);

  
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TitleBackSearchHeader hasSearch Title="جمع البوكس بنفسك" />
        <SelectBoxSlider width={'105%'} style={styles.SelectProductsSlider} />
        <View style={styles.divider} />
        <Text style={styles.MainTitle}>محتويات البوكس</Text>
        <FlatList
          scrollEnabled={false}
          style={{paddingBottom:40}}
          ItemSeparatorComponent={() => <View style={{height: 25}} />}
          data={BoxData}
          renderItem={({item, index}) => (
            <BoxItem options index={index} item={item} />
          )}
        />
      </ScrollView>
      <View style={styles.BottomConatiner}>
        {/* <View style={styles.BottomTitleContainer}>
          <Text style={styles.numTitle}>اجمالى سعر البوكس</Text>
          <View style={styles.numContainer}>
            <Text style={styles.num}>{CalcuteBoxTotal(BoxData,CustomBoxIds)} جنية</Text>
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
            Title="التالى"
            onPress={() => {
              navigation.navigate('ListWraps');
            }}
            style={{width: '47%'}}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ListBoxesScreen;
