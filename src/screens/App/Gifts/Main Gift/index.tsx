import {
  View,
  Text,
  Image,
  FlatList,
  ScrollView,
  StatusBar,
  Platform,
  TouchableOpacity,
  Linking,
} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackHeader from 'components/TitleBackHeader';
import {BigLoyality, CartButton} from 'assets/svgs';
import LoyalityCard from 'components/LoyalityCard';
import {Colors} from 'theme/colors';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectUserData} from 'store/auth';
import AppSlice, {selectRewards} from 'store/app';
import AppThunks from 'store/app/thunks';
import LottieView from 'lottie-react-native';
import {BigLoader} from 'assets/lottie';
import {useNavigation} from '@react-navigation/native';
import Condetions from './components/Condetions';

const MainGiftScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const user = useAppSelector(selectUserData);
  const Rewards = useAppSelector(selectRewards);
  const [condetionsVisable, setCondetionsVisable] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(AppSlice.changeAdded(false));
      setLoading(true);
      dispatch(AppThunks.doGetRewards()).then(() => setLoading(false));
    });
    return RenderFunction;
  }, [navigation]);
  return loading ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <SafeAreaView edges={['top']} style={styles.Container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <StatusBar
          backgroundColor={Colors.primary}
          barStyle={'light-content'}
        />
        <TitleBackHeader
          onPress2={() => {
            Linking.openURL('https://syvter.com/terms');
          }}
          reward
          light
          Title="نقاط التوفير"
        />
        <View style={styles.PointsCard}>
          <View style={styles.Row}>
            <View style={styles.LoyalityTitleContainer}>
              <Text style={styles.MainLoyalityNum}>{user?.points}</Text>
              <Text style={styles.MainLoyalityTitle}>رصيد النقاط</Text>
            </View>
            <BigLoyality />
          </View>
          <Text style={styles.MainLoyalityTitle2}>برنامج نقاط التوفير </Text>
          <Text style={styles.MainLoyalityDescription}>
            احصل على نقاط مجانية فور اكتمال عملية الشراء لكل منتج ، واستفد من
            تبديل هذه النقاط بمجموعة كبيره من العروض الحصرية والمنتجات المجانيه
            ..
          </Text>
        </View>
        <View style={styles.LineContainer}>
          <Text style={styles.LineTitle}>بوكسات مقابل نقاط التوفير سهله!</Text>
          {Rewards?.length > 3 && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => navigation.navigate('AllProducts')}>
              <Text style={styles.SeeMore}>عرض الكل</Text>
            </TouchableOpacity>
          )}
        </View>
        <FlatList
          horizontal
          data={Rewards}
          inverted={Platform.OS == 'ios' ? false : true}
          style={styles.FlatListContainer}
          renderItem={({item}) => <LoyalityCard item={item} />}
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{width: 15}} />}
        />

        <Condetions
          condetionsVisable={condetionsVisable}
          setCondetionsVisable={setCondetionsVisable}
        />
        <CartButton
          width={'100%'}
          onPress={() => navigation.navigate('FreeCart')}
        />
        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default MainGiftScreen;
