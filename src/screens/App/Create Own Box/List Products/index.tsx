import {
  View,
  Text,
  FlatList,
  ScrollView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import Card from './components/Card';
import TitleBackSearchHeader from 'components/TitleBackSearchHeader';
import {EmptySearch, SelectProductsSlider} from 'assets/svgs';
import Button from 'components/Button';
import {Colors} from 'theme/colors';
import {useAppDispatch, useAppSelector} from 'store/store';
import Toast from 'react-native-root-toast';
import AppThunks from 'store/app/thunks';
import AppSlice, {selectAllItems, selectAppPage} from 'store/app';
import {useNavigation} from '@react-navigation/native';
import {CalcuteBoxTotal, handleInfinityScroll} from 'theme/HF';
import ProductDetails from './components/ProductDetails';
import {selectCustomBoxData, selectCustomBoxIds} from 'store/general';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';

const ListProductsScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const Products = useAppSelector(selectAllItems);
  const Page = useAppSelector(selectAppPage);
  const BoxCart = useAppSelector(selectCustomBoxData);
  const CustomBoxIds = useAppSelector(selectCustomBoxIds);
  const [limit, setLimit] = React.useState<number>(1);
  const [load, setLoad] = React.useState(true);
  const [load2, setLoad2] = React.useState(false);
  const [value, setValue] = React.useState('');
  const [isVisible, setIsVisible] = React.useState(false);
  const [index, setIndex] = React.useState<any>(null);

  React.useEffect(() => {
    {
      limit > 1 && setLoad2(true);
    }
    {
      limit > 1 &&
        dispatch(AppThunks.doGetAllItems(`?page=${limit}&search=`)).then(() =>
          setLoad2(false),
        );
    }
  }, [limit]);

  React.useEffect(() => {
    setLimit(1);
    dispatch(AppSlice.chnagePage(1));
    dispatch(AppSlice.changeAllItems([]));
    const timer = setTimeout(() => {
      dispatch(AppThunks.doGetAllItems(`?page=${limit}&search=${value}`)).then(
        () => {
          setLoad(false);
        },
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [value]);

  const _MoveNextStep = () => {
    if (BoxCart?.length < 2 || BoxCart?.length > 10) {
      dispatch(
        AppSlice.changeAppMessage(`لا يمكن ان تقل عن 2 منتجات ولا تزيد عن 10`),
      );
      dispatch(AppSlice.changeAppHasError(true));
    } else {
      navigation.navigate('ListBox');
    }
  };

  return load ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <ScrollView
        onMomentumScrollEnd={event => {
          if (handleInfinityScroll(event)) {
            Products?.length % 20 == 0 && limit != Page && setLimit(limit + 1);
          }
        }}
        showsVerticalScrollIndicator={false}>
        <TitleBackSearchHeader
          value={value}
          setValue={setValue}
          Title="جمع البوكس بنفسك"
        />
        <SelectProductsSlider
          width={'105%'}
          style={styles.SelectProductsSlider}
        />
        <View style={styles.divider} />
        {Products?.length == 0 ? (
          <View style={styles.EmptyContainer}>
            <EmptySearch />
            <Text numberOfLines={1} style={styles.EmptyTitle}>
              لا توجد نتائج “{value}“{' '}
            </Text>
            <Text style={styles.EmptySubTitle}>
              حاول توضح اكتر نوع وتصنيف المنتج فى البحث..
            </Text>
          </View>
        ) : (
          <FlatList
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{height: 25}} />}
            data={Products}
            renderItem={({item, index}) => (
              <Card
                onpress={() => {
                  setIsVisible(true);
                  setIndex(index);
                }}
                item={item}
              />
            )}
          />
        )}
        {load2 && (
          <ActivityIndicator
            style={styles.ActivityIndicator}
            size={25}
            color={Colors.primary}
          />
        )}
      </ScrollView>

      <View style={styles.BottomConatiner}>
        <View style={styles.BottomTitleContainer}>
          <Text style={styles.numTitle}>اجمالى سعر البوكس</Text>
          <View style={styles.numContainer}>
            <Text style={styles.num}>
              {CalcuteBoxTotal(BoxCart, CustomBoxIds)} جنية
            </Text>
          </View>
          <Text style={styles.numTitle}>منتجات داخل البوكس</Text>
          <View style={styles.numContainer}>
            <Text style={styles.num}>{BoxCart?.length}</Text>
          </View>
        </View>
        <Button
          Title="التالى"
          onPress={() => {
            _MoveNextStep();
          }}
        />
      </View>
      {index != null && (
        <ProductDetails
          index={index}
          isVisible={isVisible}
          setIsVisible={setIsVisible}
        />
      )}
    </SafeAreaView>
  );
};

export default ListProductsScreen;
