import {View, Text, FlatList} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import BoxCard from 'components/BoxCard';
import BackSearch from 'components/BackSearch';
import {useRoute} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import {selectCategoriesData} from 'store/app';
import {Colors} from 'theme/colors';
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';

const CategoriesDataScreen = () => {
  const {id}: any = useRoute().params;
  const dispatch = useAppDispatch();
  const Data = useAppSelector(selectCategoriesData);
  const [refreshing, setRefreshing] = React.useState(false);
  React.useEffect(() => {
    setRefreshing(true);
    dispatch(AppThunks.doGetCategoriesData(id)).then(() => {
      setRefreshing(false);
    });
  }, [id]);
  return (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <BackSearch />
      <Text style={styles.BoxesTitle}>{Data?.name}</Text>
      {refreshing ? (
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
              isLoading={refreshing}
            />
          )}
        />
      ) : (
        <FlatList
          numColumns={2}
          key={'#'}
          keyExtractor={item => '#' + item.id}
          columnWrapperStyle={styles.columnWrapperStyle}
          showsVerticalScrollIndicator={false}
          data={Data?.boxes}
          renderItem={({item}) => <BoxCard item={item} />}
        />
      )}

      <View style={{height: 30}} />
    </SafeAreaView>
  );
};

export default CategoriesDataScreen;
