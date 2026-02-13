import {FlatList, Text, View} from 'react-native';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {EmptyNotification} from 'assets/svgs';
import {styles} from './styles';
import TitleBackHeader from 'components/TitleBackHeader';
import NotificationCard from './components/Card';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralThunks from 'store/general/thunks';
import {selectNotifications} from 'store/general';
import {useNavigation} from '@react-navigation/native';
import PopUpNotification from './components/PopUp';
import {BigLoader} from 'assets/lottie';
import LottieView from 'lottie-react-native';

const NotificationScreen = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation();
  const Notification = useAppSelector(selectNotifications);
  const [load, setLoad] = React.useState(true);

  React.useEffect(() => {
    setLoad(true);
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(GeneralThunks.doGetNotifications()).then(() => {
        setLoad(false);
      });
      dispatch(GeneralThunks.doSeenNotifications());
    });
    return RenderFunction;
  }, [navigation]);
  return load ? (
    <View style={styles.LottieContainer}>
      <LottieView source={BigLoader} style={styles.Lottie} autoPlay />
    </View>
  ) : (
    <>
      <SafeAreaView edges={['top']} style={styles.Container}>
        <PopUpNotification />
        <TitleBackHeader Title="الاشعارات" />
        {Notification?.length == 0 ? (
          <View style={styles.EmptyContainer}>
            <EmptyNotification />
            <Text style={styles.EmptyText}>
              الاشعارات فاضية شوية ونبعتلك عروض حلوه خليك متابع!
            </Text>
          </View>
        ) : (
          <FlatList
            style={styles.FlatList}
            showsVerticalScrollIndicator={false}
            data={Notification}
            ItemSeparatorComponent={() => <View style={styles.divider} />}
            ListFooterComponent={() => <View style={styles.Footer} />}
            renderItem={({item}) => <NotificationCard item={item} />}
          />
        )}
      </SafeAreaView>
    </>
  );
};

export default NotificationScreen;
