import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  Platform,
  RefreshControl,
  Dimensions,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import {
  ActiveOne,
  ActiveTwo,
  DeActiveOne,
  DeActiveTwo,
  Search,
} from 'assets/svgs';
import Header from './Components/Header';
import {FlatList} from 'react-native';
import CategoryCard from './Components/CategoryCard';
import BoxCard from 'components/BoxCard';
import {CollectBox} from 'assets/images';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthThunks from 'store/auth/thunks';
import {selectIsAuth} from 'store/auth';
import AppThunks from 'store/app/thunks';
import {useNavigation} from '@react-navigation/native';
import AppSlice, {
  selectHomeData,
  selectIsUpdated,
  selectRefreshHome,
} from 'store/app';
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';
import {Colors} from 'theme/colors';
import ImageSlider from './Components/ImageSlider';
import PopUpModal from './Components/PopUp';
import UpdateModal from './Components/UpdateModal';
import GeneralSlice, {selectBack} from 'store/general';
import AuthModal from 'components/AuthModal';
import Fonts from 'theme/fonsFamily';

const HomeScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const isAuth = useAppSelector(selectIsAuth);
  const Updated = useAppSelector(selectIsUpdated);
  const HomeData = useAppSelector(selectHomeData);
  const refreshing = useAppSelector(selectRefreshHome);
  const Back = useAppSelector(selectBack);
  const [isVisible, setIsVisible] = React.useState<boolean>(true);
  const [AuthVisable, setAuthVisable] = React.useState<boolean>(false);
  const [ActiveIndex, setActiveIndex] = React.useState(1);

  const onRefresh = React.useCallback(() => {
    dispatch(AppSlice.changeRefreshHome(true));
    setTimeout(() => {
      dispatch(AppThunks.doGetHomeData()).then(() => {
        dispatch(AppSlice.changeRefreshHome(false));
      });
    }, 2000);
  }, []);

  React.useEffect(() => {
    dispatch(AppSlice.changeRefreshHome(true));
    isAuth && dispatch(AppThunks.doGetFavorites());
    isAuth && dispatch(AuthThunks.doGetMyProfile());
   isAuth &&  dispatch(AppThunks.doGetCart());
    dispatch(AppThunks.doGetHomeData()).then(() => {
      dispatch(AppSlice.changeRefreshHome(false));
    });
  }, []);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(GeneralSlice.changeCustomBoxIDs([]));
      dispatch(GeneralSlice.changeCustomBoxData([]));
    });
    return RenderFunction;
  }, [navigation]);

  return (
    <>
      <AuthModal isVisible={AuthVisable} setIsVisable={setAuthVisable} />
      {Updated && <UpdateModal />}
      {HomeData?.popup != null && refreshing == false && Back == false && (
        <PopUpModal
          isVisible={isVisible}
          setIsVisable={setIsVisible}
          data={HomeData?.popup}
        />
      )}
      <SafeAreaView edges={['top']} style={styles.StatusBar} />
      <ScrollView
        bounces={!refreshing}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        style={styles.Container}>
        <View
          style={
            HomeData?.banners?.length == 0
              ? styles.EmptyOrangeContainer
              : styles.OrangeContainer
          }>
          <Header />
          {refreshing && HomeData?.banners?.length != 0 ? (
            <SkeletonContent
              containerStyle={styles.containerStyle2}
              highlightColor={Colors.lwhite}
              boneColor={Colors.lwhite}
              animationDirection="horizontalLeft"
              layout={[styles.layout3]}
              isLoading={refreshing}
            />
          ) : (
            <ImageSlider data={HomeData?.banners} />
          )}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {
              navigation.navigate('Search');
            }}
            style={styles.SearchContainer}>
            <Text style={styles.SearchTitle}>ابحث عن البوكس المناسب</Text>
            <Search />
          </TouchableOpacity>
        </View>
        {refreshing && (
          <FlatList
            horizontal
            data={[1, 2, 3]}
            inverted={Platform.OS == 'ios' ? false : true}
            style={styles.FlatListCategoriesStyle}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.CategorycontentContainerStyle}
            ListHeaderComponent={() => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  isAuth
                    ? navigation.navigate('CreateBox')
                    : setAuthVisable(true)
                }>
                <Image source={CollectBox} style={styles.CollectBoxButton} />
              </TouchableOpacity>
            )}
            renderItem={() => (
              <SkeletonContent
                containerStyle={styles.containerStyle2}
                highlightColor={Colors.lwhite}
                boneColor={Colors.lwhite}
                animationDirection="horizontalLeft"
                layout={[styles.layout]}
                isLoading={refreshing}
              />
            )}
          />
        )}
        {!refreshing && (
          <FlatList
            horizontal
            inverted={Platform.OS == 'ios' ? false : true}
            style={styles.FlatListCategoriesStyle}
            ListHeaderComponent={() => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() =>
                  isAuth
                    ? navigation.navigate('CreateBox')
                    : setAuthVisable(true)
                }>
                <Image source={CollectBox} style={styles.CollectBoxButton} />
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.CategorycontentContainerStyle}
            showsHorizontalScrollIndicator={false}
            data={HomeData?.categories}
            renderItem={({item, index}) => <CategoryCard item={item} />}
          />
        )}
        <View style={{paddingHorizontal: 20}}>
          {!refreshing &&
            HomeData?.sections?.map((section: any, idx: number) => {
              if (!section?.products || section.products.length === 0) {
                return null;
              }
              return (
                <View key={idx}>
                  <View
                    style={{
                      ...styles.TitleContainer,
                      flexDirection: 'row-reverse',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}>
                    <Text style={styles.BoxesTitle}>{section?.name}</Text>
                    {section?.has_more && (
                      <TouchableOpacity
                        onPress={() => {
                          navigation.navigate('homeCategories', {
                            id: section?.id,
                            name: section?.name,
                          });
                        }}>
                        <Text
                          style={{
                            color: Colors.primary,
                            fontSize: 13,
                            fontWeight: '500',
                            fontFamily: Fonts.ArabicMedium,
                            textDecorationLine: 'underline',
                          }}>
                          عرض الكل
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <FlatList
                    data={section?.products}
                    keyExtractor={item => '#' + item.id}
                    // numColumns={2}
                    horizontal
                    // columnWrapperStyle={styles.columnWrapperStyle}
                    // scrollEnabled={false}
                    inverted
                    ItemSeparatorComponent={() => <View style={{width: 15}} />}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({item}) => <BoxCard item={item} />}
                  />
                </View>
              );
            })}
        </View>
        <View style={{height: 30}} />
      </ScrollView>
    </>
  );
};

export default HomeScreen;
