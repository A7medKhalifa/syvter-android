import React from 'react';
import {FlatList, ScrollView, Text, View} from 'react-native';
import {styles} from './style';
import {SafeAreaView} from 'react-native-safe-area-context';
import TitleBackHeader from 'components/TitleBackHeader';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation} from '@react-navigation/native';
import {OrderAgain, Ratings, RatingsPlaceHolder} from 'assets/svgs';
import BoxCard from 'components/BoxCard';
import RatingCard from './components/RatingCard';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import GeneralThunks from 'store/general/thunks';
import {selectAllRatings} from 'store/general';
import Button from 'components/Button';

const RatingsScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const AllRatings = useAppSelector(selectAllRatings);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    setLoading(true);
    dispatch(GeneralThunks.doGetAllRatings()).then(() => setLoading(false));
  }, []);

  return loading ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <>
      <SafeAreaView edges={['top']} style={styles.Container}>
        <TitleBackHeader Title="تقييماتك و مشترياتك" />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.ScrollView}>
          <View style={styles.Row}>
            <Text style={styles.OrderAgainText}>شراء مرة اخري</Text>
            <OrderAgain />
          </View>
          {AllRatings?.box_history?.length === 0 ? (
            <View style={styles.PlaceholderContainer}>
              <RatingsPlaceHolder />
              <Text style={styles.PlaceholderText}>
                يتم عرض المنتجات التي قمت بشرائها من قبل هنا، لتسهيل عملية إعادة
                شرائها في حال رغبتك في ذلك.
              </Text>
              <Button
                NotFill
                Title="تسوق الان!"
                onPress={() => {
                  navigation.navigate('Home');
                }}
              />
              <View style={{height: 30}} />
            </View>
          ) : (
            <FlatList
              inverted
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.FlatList}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
              data={AllRatings?.box_history}
              renderItem={({item, index}) => (
                <View
                  style={[
                    styles.Row,
                    {
                      marginLeft:
                        index === AllRatings?.box_history?.length - 1 ? 5 : 0,
                      marginRight:
                        index === AllRatings?.box_history?.length - 1 ? -8 : 0,
                    },
                  ]}>
                  <BoxCard item={item} />
                  <View style={styles.divider} />
                </View>
              )}
            />
          )}
          <View style={styles.Row}>
            <Text style={styles.OrderAgainText}>تقييماتك</Text>
            <Ratings />
          </View>
          {AllRatings?.ratings?.length === 0 ? (
            <View style={styles.PlaceholderContainer}>
              <RatingsPlaceHolder />
              <Text style={styles.PlaceholderText}>
                يتم عرض المنتجات التي قمت بشرائها من قبل هنا، لتسهيل عملية إعادة
                شرائها في حال رغبتك في ذلك.
              </Text>
              <Button
                NotFill
                Title="تصفح طلباتي"
                onPress={() => {
                  navigation.navigate('History', {type: null});
                }}
              />
              <View style={{height: 30}} />
            </View>
          ) : (
            <FlatList
              data={AllRatings?.ratings}
              renderItem={({item}) => <RatingCard item={item} />}
            />
          )}
          <View style={{height: 50}} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default RatingsScreen;
