import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import BoxCard from 'components/BoxCard';
import BackSearch from 'components/BackSearch';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectSearchResults, selectSearchTitle} from 'store/general';
import {EmptySearch} from 'assets/svgs';

const BoxesSearchScreen = () => {
  const dispatch = useAppDispatch();
  const [load, setLoad] = React.useState(false);
  const SearchData = useAppSelector(selectSearchResults);
  const inputValue = useAppSelector(selectSearchTitle);

  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <BackSearch value={inputValue} setLoad={setLoad} />
      {SearchData?.length == 0 ? (
        <View style={styles.EmptyContainer}>
          <EmptySearch />
          <Text numberOfLines={1} style={styles.EmptyTitle}>
            لا توجد نتائج “{inputValue}“{' '}
          </Text>
          <Text style={styles.EmptySubTitle}>
            حاول توضح اكتر نوع وتصنيف المنتج فى البحث..
          </Text>
        </View>
      ) : (
        <FlatList
          numColumns={2}
          key={'#'}
          keyExtractor={item => '#' + item.id}
          columnWrapperStyle={styles.columnWrapperStyle}
          style={styles.FlatList}
          showsVerticalScrollIndicator={false}
          data={inputValue === '' ? SearchData?.slice(0, 3) : SearchData}
          renderItem={({item}) => <BoxCard item={item} />}
        />
      )}
      <View style={{height: 30}} />
    </SafeAreaView>
  );
};

export default BoxesSearchScreen;
