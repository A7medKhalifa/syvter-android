import React from 'react';
import {ActivityIndicator, FlatList, ScrollView, View} from 'react-native';
import {styles} from './style';
import AnimatedAcordion from './components/Acordion';
import {SafeAreaView} from 'react-native-safe-area-context';
import TitleBackHeader from 'components/TitleBackHeader';
import SearchHeader from 'components/Search';
import {useAppDispatch, useAppSelector} from 'store/store';
import AppThunks from 'store/app/thunks';
import AppSlice, {selectAppPage, selectFaqs} from 'store/app';
import {useNavigation} from '@react-navigation/native';
import SkeletonContent from '@l7aromeo/react-native-skeleton-content-nonexpo';
import {Colors} from 'theme/colors';

const FAQScreen = () => {
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const Page = useAppSelector(selectAppPage);
  const [limit, setLimit] = React.useState<number>(1);
  const [load, setLoad] = React.useState(false);
  const [load2, setLoad2] = React.useState(false);
  const [value, setValue] = React.useState('');
  const Faqs = useAppSelector(selectFaqs);

  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      setLimit(1);
      setLoad(true);
      dispatch(AppSlice.chnagePage(1));
      dispatch(AppSlice.changeFaqs([]));
    });
    return RenderFunction;
  }, [navigation]);

  React.useEffect(() => {
    {
      limit > 1 && setLoad2(true);
    }
    {
      limit > 1 &&
        dispatch(AppThunks.doGetFaqs(`?page=${limit}&search=`)).then(() =>
          setLoad2(false),
        );
    }
  }, [limit]);

  React.useEffect(() => {
    dispatch(AppSlice.changeFaqs([]));
    const timer = setTimeout(() => {
      dispatch(AppThunks.doGetFaqs(`?page=${limit}&search=${value}`)).then(
        () => {
          setLoad(false);
        },
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [value]);
  return (
    <>
      <SafeAreaView edges={['top']} style={styles.Container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <TitleBackHeader Title="الاسئلة الشائعة" />
          <View style={{height: 20}} />
          <SearchHeader value={value} setValue={setValue} />
          <View style={{height: 20}} />
          {!load ? (
            <AnimatedAcordion
              data={Faqs}
              query={
                Faqs?.length % 20 == 0 && limit != Page && setLimit(limit + 1)
              }
            />
          ) : (
            <FlatList
              data={[1, 2, 3, 4]}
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
          )}
          {load2 && (
            <ActivityIndicator
              style={styles.ActivityIndicator}
              size={25}
              color={Colors.primary}
            />
          )}
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default FAQScreen;
