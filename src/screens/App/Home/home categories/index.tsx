import {View, Text, FlatList, Image, ActivityIndicator} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import SearchHeader from 'components/Search';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectIsAuth} from 'store/auth';
import AppSlice, {
  selectAppPage,
  selectCategories,
  selectHomeCategories,
} from 'store/app';
import AppThunks from 'store/app/thunks';
import {handleInfinityScroll} from 'theme/HF';
import {Colors} from 'theme/colors';
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';
import BoxCard from 'components/BoxCard';
import TitleBackHeader from 'components/TitleBackHeader';

const HomeCategoriesScreen = () => {
  const {id, name}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Page = useAppSelector(selectAppPage);
  const [limit, setLimit] = React.useState<number>(1);
  const [load, setLoad] = React.useState(false);
  const [load2, setLoad2] = React.useState(false);
  const Data = useAppSelector(selectHomeCategories);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      setLimit(1);
      setLoad(true);
      dispatch(AppSlice.chnagePage(1));
      dispatch(AppSlice.changeHomeCategories([]));
      dispatch(AppThunks.doGetHomeCategories(id)).then(() => setLoad(false));
    });
    return RenderFunction;
  }, [navigation]);

  React.useEffect(() => {
    {
      limit > 1 && setLoad2(true);
    }
    {
      limit > 1 &&
        dispatch(AppThunks.doGetHomeCategories(id)).then(() => setLoad2(false));
    }
  }, [limit]);

  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <TitleBackHeader Title={name} />
      {load ? (
        <FlatList
          data={[1, 2]}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          renderItem={() => (
            <SkeletonContent
              containerStyle={styles.containerStyle}
              highlightColor={Colors.lwhite}
              boneColor={Colors.lwhite}
              animationDirection="horizontalLeft"
              layout={[styles.layout2]}
              isLoading={load}
            />
          )}
        />
      ) : (
        <FlatList
          key={'#'}
          data={Data}
          numColumns={2}
          keyExtractor={item => '#' + item.id}
          showsVerticalScrollIndicator={false}
          style={styles.FlatList}
          columnWrapperStyle={styles.columnWrapperStyle}
          onMomentumScrollEnd={event => {
            if (handleInfinityScroll(event)) {
              Data?.length % 20 == 0 && limit != Page && setLimit(limit + 1);
            }
          }}
          renderItem={({item}) => <BoxCard item={item} />}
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

export default HomeCategoriesScreen;
