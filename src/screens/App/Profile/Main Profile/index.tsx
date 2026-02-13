import React from 'react';
import {styles} from './styles';
import {SafeAreaView} from 'react-native-safe-area-context';
import {
  FlatList,
  Image,
  Linking,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  HelpCenter,
  Notification2,
  Settings,
  ShareWithFriends,
} from 'assets/svgs';
import Card from './components/Card';
import {ProfileList, ProfileList2} from 'theme/Dummy';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthSlice, {selectIsAuth, selectUserData} from 'store/auth';
import FastImage from 'react-native-fast-image';
import {useNavigation} from '@react-navigation/native';
import AuthThunks from 'store/auth/thunks';
import Button from 'components/Button';
import {Avatar} from 'assets/images';
import ViewImage from 'components/ViewImage';
import ShareCard from './components/ShareCard';
import DoneRateModal from './components/DoneRateModal';
import DoneShareApp from './components/DoneShareApp';

const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const User = useAppSelector(selectUserData);
  const isAuth = useAppSelector(selectIsAuth);
  const [isVisible, setIsVisible] = React.useState(false);

  console.log(User);
  
  React.useEffect(() => {
    const RenderFunction = navigation.addListener('focus', () => {
      dispatch(AuthSlice.chnageEdited(false));
      isAuth && dispatch(AuthThunks.doGetMyProfile());
    });
    return RenderFunction;
  }, [navigation]);
  dispatch(AuthSlice.chnageEdited(false));
  return (
    <>
      <DoneRateModal />
      <DoneShareApp />
      <SafeAreaView edges={['top']} style={styles.StatusBar} />
      <SafeAreaView edges={['']} style={styles.Container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <ViewImage
            setIsVisible={setIsVisible}
            isVisible={isVisible}
            link={User?.image}
          />
          <View style={styles.ProfileContainer}>
            {isAuth ? (
              <View style={styles.DataCointainer}>
                <View style={styles.DataHead}>
                  <View style={{width: '80%', alignItems: 'flex-end'}}>
                    <Text numberOfLines={1} style={styles.UserName}>
                      {User?.name}
                    </Text>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => navigation.navigate('EditProfile')}
                      style={[styles.DataHead, {marginTop: 5, marginRight: 5}]}>
                      <Text style={styles.EditTitle}>تعديل بيانات الحساب</Text>
                      <Settings />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    disabled={User?.image == null || User?.image == undefined}
                    onPress={() => setIsVisible(true)}
                    activeOpacity={0.8}>
                    <FastImage
                      resizeMode="cover"
                      source={{uri: User?.image}}
                      style={styles.Avatar}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <View style={styles.DataCointainer}>
                <View style={[styles.DataHead, {alignItems: 'center'}]}>
                  <Text numberOfLines={1} style={styles.UserName}>
                    انضم الان!
                  </Text>
                  <Image source={Avatar} style={styles.Avatar} />
                </View>
              </View>
            )}
          </View>
          <View style={{paddingHorizontal: 20}}>
            {!isAuth ? (
              <>
                <Button
                  Title="إنشاء حساب جديد"
                  style={{
                    marginTop: 50,
                    marginBottom: 30,
                  }}
                  onPress={() => {
                    navigation.replace('Auth');
                  }}
                />
                <Card
                  item={{
                    Title: 'الاشعارات',
                    Icon: <Notification2 />,
                    nav: () => Linking.openSettings(),
                  }}
                />
                <View style={styles.divider} />
                <Card
                  item={{
                    Title: 'مركز المساعدة',
                    Icon: <HelpCenter />,
                    nav: 'SupportCenter',
                  }}
                />
              </>
            ) : (
              <>
                <FlatList
                  scrollEnabled={false}
                  data={ProfileList}
                  style={{paddingTop: 40}}
                  ItemSeparatorComponent={() => <View style={styles.divider} />}
                  renderItem={({item}) => <Card item={item} />}
                />
                <View style={styles.divider} />
                <ShareCard />
                <View style={styles.divider} />
                <FlatList
                  scrollEnabled={false}
                  data={ProfileList2}
                  style={{paddingBottom: 40}}
                  ItemSeparatorComponent={() => <View style={styles.divider} />}
                  renderItem={({item}) => <Card item={item} />}
                />
                {/* <ShareWithFriends width={'100%'} /> */}
              </>
            )}
          </View>
          <Text style={[styles.Version, {marginTop: isAuth ? -15 : 20}]}>
            اصدار التطبيق 1.0
          </Text>
          <View style={styles.FakeView} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default ProfileScreen;
