import {FlatList, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {EmptyFav} from 'assets/svgs';
import {styles} from './styles';
import BoxCard from 'components/BoxCard';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectFavourites} from 'store/app';
import AppThunks from 'store/app/thunks';
import {selectIsAuth} from 'store/auth';
import TitleBackHeader from 'components/TitleBackHeader';
import {useNavigation} from '@react-navigation/native';

const FavouriteScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const Favourites = useAppSelector(selectFavourites);
  const isAuth = useAppSelector(selectIsAuth);
  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      isAuth && dispatch(AppThunks.doGetFavorites());
    });
    return RenderFunction;
  }, [navigation]);
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <TitleBackHeader Title="المفضلة" />
      {Favourites?.length == 0 || !isAuth ? (
        <View style={styles.EmptyFav}>
          <EmptyFav />
        </View>
      ) : (
        <FlatList
          numColumns={2}
          key={'#'}
          keyExtractor={item => '#' + item.id}
          columnWrapperStyle={styles.columnWrapperStyle}
          style={styles.List}
          showsVerticalScrollIndicator={false}
          data={Favourites}
          renderItem={({item}) => <BoxCard item={item} />}
        />
      )}
    </SafeAreaView>
  );
};
export default FavouriteScreen;
