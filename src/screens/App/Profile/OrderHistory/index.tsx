import React from 'react';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import TitleBackHeader from 'components/TitleBackHeader';
import {FlatList, ScrollView, Text, TouchableOpacity, View} from 'react-native';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import AppSlice, {selectHistory, selectReturnsBox} from 'store/app';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  EmptyHistory,
  HistoryTabFirst,
  HistoryTabSecond,
  HistoryTabThird,
} from 'assets/svgs';
import Card from './components/Card';
import ReturnCard from './components/ReturnCard';

const OrderHistoryScreen = () => {
  const {type}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [loading, setLoading] = React.useState(true);
  const History = useAppSelector(selectHistory);
  const ReturnsBox = useAppSelector(selectReturnsBox);
  const DliveredHistory = History?.filter((data: any) => data.status === 3);
  const PendingHistory = History?.filter((data: any) => data.status != 3);
  React.useEffect(() => {
    setLoading(true);
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(AppThunks.doGetOrderHistory()).then(() => {
        dispatch(AppThunks.doGetReturnsBox()).then(() => setLoading(false));
      });
      dispatch(AppSlice.changeisDone(false));
    });
    return RenderFunction;
  }, [navigation]);
  return loading ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <TitleBackHeader
        onPress={() =>
          type == 'cart' ? navigation.navigate('App') : navigation.goBack()
        }
        Title="طلباتي"
      />
      <View style={{marginTop: 20}} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          onPress={() => {
            setSelectedIndex(0);
          }}
          activeOpacity={0.8}
          style={styles.fakeRight}
        />
        <TouchableOpacity
          onPress={() => {
            setSelectedIndex(1);
          }}
          activeOpacity={0.8}
          style={styles.fakeLeft}
        />
        <TouchableOpacity
          onPress={() => {
            setSelectedIndex(2);
          }}
          activeOpacity={0.8}
          style={styles.fakeCenter}
        />
        {selectedIndex == 0 ? (
          <HistoryTabFirst width={'100%'} />
        ) : selectedIndex == 1 ? (
          <HistoryTabSecond width={'100%'} />
        ) : (
          <HistoryTabThird style={{alignSelf: 'center'}} width={'102%'} />
        )}

        {(
          selectedIndex == 1
            ? DliveredHistory?.length == 0
            : selectedIndex == 2
            ? ReturnsBox?.length == 0
            : PendingHistory?.length == 0
        ) ? (
          <View style={styles.EmptyFav}>
            <EmptyHistory />
            <Text style={styles.EmptyCartTitle}>سجل الطلبات فاضي!</Text>
            <Text style={styles.EmptyCartDescription}>
              اطلب دلوقتي اول بوكس ليك وتابع الطلبات وحالة كل طلب من هنا ..
            </Text>
          </View>
        ) : (
          <FlatList
            scrollEnabled={false}
            data={
              selectedIndex == 1
                ? DliveredHistory
                : selectedIndex == 2
                ? ReturnsBox
                : PendingHistory
            }
            showsVerticalScrollIndicator={false}
            style={{marginTop: 15}}
            ItemSeparatorComponent={() => <View style={{height: 20}} />}
            renderItem={({item}) =>
              selectedIndex == 2 ? (
                <ReturnCard item={item} />
              ) : (
                <Card item={item} />
              )
            }
          />
        )}
        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default OrderHistoryScreen;
