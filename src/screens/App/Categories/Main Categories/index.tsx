import {
    View,
    Text,
    FlatList,
    Image,
    Platform,
    StatusBar,
    ActivityIndicator,
    Keyboard,
  } from 'react-native';
  import React from 'react';
  import {SafeAreaView} from 'react-native-safe-area-context';
  import {styles} from './styles';
  import SearchHeader from 'components/Search';
  import {TouchableOpacity} from 'react-native-gesture-handler';
  import {useNavigation} from '@react-navigation/native';
  import {useAppDispatch, useAppSelector} from 'store/store';
  import {selectIsAuth} from 'store/auth';
  import AppSlice, {selectAppPage, selectCategories} from 'store/app';
  import AuthThunks from 'store/auth/thunks';
  import AppThunks from 'store/app/thunks';
  import {handleInfinityScroll} from 'theme/HF';
  import {Colors} from 'theme/colors';
  import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';
  
  const CategoriesScreen = () => {
    const dispatch = useAppDispatch();
    const navigation = useNavigation<any>();
    const isAuth = useAppSelector(selectIsAuth);
    const Page = useAppSelector(selectAppPage);
    const [value, setValue] = React.useState('');
    const [limit, setLimit] = React.useState<number>(1);
    const [load, setLoad] = React.useState(false);
    const [load2, setLoad2] = React.useState(false);
    const Categories = useAppSelector(selectCategories);
  
    // Function to add empty items if necessary
    const getAdjustedCategories = () => {
      const adjustedCategories = [...Categories];
      const remainder = adjustedCategories.length % 4;
  
      if (remainder !== 0) {
        for (let i = 0; i < 4 - remainder; i++) {
          adjustedCategories.push({ empty: true });
        }
      }
  
      return adjustedCategories;
    };
  
    React.useEffect(() => {
      const RenderFunction = navigation.addListener('focus', () => {
        setLimit(1);
        setLoad(true);
        dispatch(AppSlice.chnagePage(1));
        dispatch(AppSlice.changeCategories([]));
        dispatch(AppThunks.doGetCategories(`?page=${limit}&search=`)).then(() =>
          setLoad(false),
        );
      });
      return RenderFunction;
    }, [navigation]);
  
    React.useEffect(() => {
      {
        limit > 1 && setLoad2(true);
      }
      {
        limit > 1 &&
          dispatch(AppThunks.doGetCategories(`?page=${limit}`)).then(() =>
            setLoad2(false),
          );
      }
    }, [limit]);
  
    React.useEffect(() => {
      dispatch(AppSlice.changeCategories([]));
      const timer = setTimeout(() => {
        value != '' &&
          dispatch(
            AppThunks.doGetCategories(`?page=${limit}&search=${value}`),
          ).then(() => setLoad(false));
      }, 500);
      return () => clearTimeout(timer);
    }, [value]);
  
    return (
      <SafeAreaView edges={['top']} style={styles.Container}>
        <SearchHeader value={value} setValue={setValue} />
        <Text style={styles.BoxesTitle}>كل الفئات اللى تحبها</Text>
        {load ? (
          <FlatList
            numColumns={4}
            columnWrapperStyle={[styles.columnWrapperStyle, { flexDirection: 'row-reverse' }]} // Start from right
            data={[
              1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
              20, 21, 22, 23, 24,
            ]}
            showsVerticalScrollIndicator={false}
            renderItem={() => (
              <SkeletonContent
                containerStyle={styles.containerStyle}
                highlightColor={Colors.lwhite}
                boneColor={Colors.lwhite}
                animationDirection="horizontalLeft"
                layout={[styles.layout]}
                isLoading={load}
              />
            )}
          />
        ) : (
          <FlatList
            numColumns={4}
            showsVerticalScrollIndicator={false}
            data={getAdjustedCategories()}
            columnWrapperStyle={[styles.columnWrapperStyle, { flexDirection: 'row-reverse' }]} // Start from right
            onMomentumScrollEnd={event => {
              if (handleInfinityScroll(event)) {
                Categories?.length % 20 == 0 &&
                  limit != Page &&
                  setLimit(limit + 1);
              }
            }}
            renderItem={({item}: any) =>
              !item?.empty ? (
                <>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => {
                      navigation.navigate('CategoriesData', {id: item?.id});
                    }}
                    style={styles.ItemContainer}>
                    <Image style={styles.Image} source={{uri: item?.image}} />
                    <Text style={styles.ItemName}>{item?.name}</Text>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  {Categories?.length % 4 === 2 ? (
                    <>
                      <View style={styles.invisible} />
                      <View style={styles.invisible} />
                    </>
                  ) : (
                    <>
                      <View style={styles.invisible} />
                    </>
                  )}
                </>
              )
            }
          />
        )}
        {load2 && (
          <ActivityIndicator
            style={styles.ActivityIndicator}
            size={25}
            color={Colors.primary}
          />
        )}
        <View style={{height: 30}} />
      </SafeAreaView>
    );
  };
  
  export default CategoriesScreen;