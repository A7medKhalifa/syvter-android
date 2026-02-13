import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AuthStackScreens from './Auth';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import SplashScreen from 'screens/Splash';
import {useAppSelector} from 'store/store';
import {selectIsAuth} from 'store/auth';
import {
  AddAddressScreen,
  AddFriendAddressScreen,
  AddressesScreen,
  AllProductsScreen,
  BoxDetailScreen,
  BoxesFilterScreen,
  BoxesSearchScreen,
  CategoriesDataScreen,
  CustomBoxeReciptScreen,
  DeleteAccountPolicyScreen,
  EditPasswordScreen,
  EditProfileScreen,
  FAQScreen,
  FavouriteScreen,
  ListBoxesScreen,
  ListProductsScreen,
  ListWrapsScreen,
  MainGiftScreen,
  NotificationScreen,
  OrderDetailScreen,
  OrderHistoryScreen,
  RateBoxScreen,
  RatingHistoryScreen,
  ReturnOrderDetailScreen,
  ReturnReasonScreen,
  ReturnScreen,
  SupportCenterScreen,
  WhoUsScreen,
  RatingsScreen,
  EditRatingScreen,
  HomeCategoriesScreen
} from 'screens/App';
import BottomTabs from './BottomTab/MainBottomTabs';
import LostConnectionScreen from 'screens/Lost Connection';
import UpdateModal from 'screens/App/Home/Main Home/Components/UpdateModal';
import {selectIsUpdated} from 'store/app';
import {Linking} from 'react-native';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import FreeCartScreen from 'screens/App/Gifts/Free Cart';
import ListOptionsScreen from 'screens/App/Create Own Box/List Options';
import ReturnAddressesScreen from 'screens/App/Return/Addresses';
import PoliciesScreen from 'screens/App/Return/Policies';
import ReelsScreen from 'screens/App/Reels';
import CustomToast from 'components/Toast';
import PaymentOnlineScreen from 'screens/App/Cart/Payment Online';

export type RootStack = {
  Splash: undefined;
  OnBoarding: undefined;
  Updated: undefined;
  Auth: undefined;
  App: undefined;
  Notification: undefined;
  BoxDetails: undefined;
  CategoriesData: undefined;
  CreateBox: undefined;
  ChangePassword: undefined;
  EditProfile: undefined;
  SupportCenter: undefined;
  FAQ: undefined;
  WhoUs: undefined;
  Addresses: undefined;
  AddAddress: undefined;
  DeleteAccountPolicy: undefined;
  AuthModal: undefined;
  History: undefined;
  OrderDetail: undefined;
  Loyality: undefined;
  AllProducts: undefined;
  FreeCart: undefined;
  Rate: undefined;
  RatingHistory: undefined;
  Search: undefined;
  Filter: undefined;
  ListBox: undefined;
  ListOptions: undefined;
  AddFriendAddress: undefined;
  ListWraps: undefined;
  CustomBoxeRecipt: undefined;
  Return: undefined;
  ReturnReason: undefined;
  ReturnAddresses: undefined;
  ReturnPolicies: undefined;
  ReturnOrderDetail: undefined;
  Favourite: undefined;
  Reels: undefined;
  Ratings: undefined;
  EditRating: undefined;
  PaymentOnline: undefined;
  homeCategories: undefined;
};

const RootStack = createNativeStackNavigator<RootStack>();

const RootStackScreens = () => {
  const [Splash, setSplash] = React.useState<boolean>(true);
  const Updated = useAppSelector(selectIsUpdated);
  const IsAuth = useAppSelector(selectIsAuth);
  React.useEffect(() => {
    setTimeout(() => {
      setSplash(false);
    }, 3500);
  }, []);

  function string_between_strings(startStr: any, endStr: any, str: any) {
    const pos = str.indexOf(startStr) + startStr.length;
    return str.substring(pos, str.indexOf(endStr, pos));
  }

  const HandleDeepLinking = () => {
    const {navigate} = useNavigation<any>();
    Linking.getInitialURL().then(link => {
      if (link?.includes('Reel')) {
        const id = string_between_strings('Reel%3D', '&apn=', link);
        navigate('Reels', {product_id: null, type: 'App', reel_id: id});
      } else {
        const id = string_between_strings('product%3D', '&apn=', link);
        navigate('BoxDetails', {id, type: 'Notback', reward: null});
      }
    });
    const handleDynamicLinks = async (link: any) => {
      if (link?.url?.includes('Reel')) {
        let id = link?.url.split('Reel=')[1];
        navigate('Reels', {product_id: null, type: 'App', reel_id: id});
      } else {
        let id = link?.url.split('product=')[1];
        navigate('BoxDetails', {id, type: 'Notback', reward: null});
      }
    };
    React.useEffect(() => {
      const unsubscribe = dynamicLinks().onLink(handleDynamicLinks);
      return () => unsubscribe();
    }, []);
    return null;
  };
  return (
    <>
      <NavigationContainer>
        <LostConnectionScreen>
          <CustomToast />
          <HandleDeepLinking />
          <RootStack.Navigator
            screenOptions={{headerShown: false, animation: 'none'}}
            initialRouteName="Splash">
            {Splash && (
              <RootStack.Screen name="Splash" component={SplashScreen} />
            )}
            {Updated && (
              <RootStack.Screen name="Updated" component={UpdateModal} />
            )}
            {!IsAuth ? (
              <>
                <RootStack.Screen name="App" component={BottomTabs} />
                <RootStack.Screen name="Auth" component={AuthStackScreens} />
                <RootStack.Screen
                  name="CategoriesData"
                  component={CategoriesDataScreen}
                />
                <RootStack.Screen
                  name="BoxDetails"
                  component={BoxDetailScreen}
                />
                <RootStack.Screen
                  name="CreateBox"
                  component={ListProductsScreen}
                />
                <RootStack.Screen
                  name="SupportCenter"
                  component={SupportCenterScreen}
                />
                <RootStack.Screen name="FAQ" component={FAQScreen} />
                <RootStack.Screen name="WhoUs" component={WhoUsScreen} />
                <RootStack.Screen
                  name="DeleteAccountPolicy"
                  component={DeleteAccountPolicyScreen}
                />
                <RootStack.Screen
                  name="RatingHistory"
                  component={RatingHistoryScreen}
                />
                <RootStack.Screen name="Search" component={BoxesSearchScreen} />
                <RootStack.Screen name="Filter" component={BoxesFilterScreen} />
              </>
            ) : (
              <>
                <RootStack.Screen name="App" component={BottomTabs} />
                <RootStack.Screen
                  name="Notification"
                  component={NotificationScreen}
                />
                <RootStack.Screen
                  name="CategoriesData"
                  component={CategoriesDataScreen}
                />
                <RootStack.Screen
                  name="homeCategories"
                  component={HomeCategoriesScreen}
                />
                <RootStack.Screen
                  name="BoxDetails"
                  component={BoxDetailScreen}
                />
                <RootStack.Screen
                  name="CreateBox"
                  component={ListProductsScreen}
                />
                <RootStack.Screen
                  name="EditProfile"
                  component={EditProfileScreen}
                />
                <RootStack.Screen
                  name="ChangePassword"
                  component={EditPasswordScreen}
                />
                <RootStack.Screen
                  name="SupportCenter"
                  component={SupportCenterScreen}
                />
                <RootStack.Screen name="Reels" component={ReelsScreen} />
                <RootStack.Screen name="FAQ" component={FAQScreen} />
                <RootStack.Screen name="WhoUs" component={WhoUsScreen} />
                <RootStack.Screen name="Ratings" component={RatingsScreen} />
                <RootStack.Screen
                  name="Addresses"
                  component={AddressesScreen}
                />
                <RootStack.Screen
                  name="AddAddress"
                  component={AddAddressScreen}
                />
                <RootStack.Screen
                  name="History"
                  component={OrderHistoryScreen}
                />
                <RootStack.Screen
                  name="OrderDetail"
                  component={OrderDetailScreen}
                />
                <RootStack.Screen name="Loyality" component={MainGiftScreen} />
                <RootStack.Screen
                  name="AllProducts"
                  component={AllProductsScreen}
                />
                <RootStack.Screen name="FreeCart" component={FreeCartScreen} />
                <RootStack.Screen
                  name="DeleteAccountPolicy"
                  component={DeleteAccountPolicyScreen}
                />
                <RootStack.Screen name="Rate" component={RateBoxScreen} />
                <RootStack.Screen
                  name="RatingHistory"
                  component={RatingHistoryScreen}
                />
                <RootStack.Screen name="Search" component={BoxesSearchScreen} />
                <RootStack.Screen name="Filter" component={BoxesFilterScreen} />
                <RootStack.Screen name="ListBox" component={ListBoxesScreen} />
                <RootStack.Screen
                  name="ListWraps"
                  component={ListWrapsScreen}
                />
                <RootStack.Screen
                  name="ListOptions"
                  component={ListOptionsScreen}
                />
                <RootStack.Screen
                  name="AddFriendAddress"
                  component={AddFriendAddressScreen}
                />
                <RootStack.Screen
                  name="CustomBoxeRecipt"
                  component={CustomBoxeReciptScreen}
                />
                <RootStack.Screen name="Return" component={ReturnScreen} />
                <RootStack.Screen
                  name="ReturnReason"
                  component={ReturnReasonScreen}
                />
                <RootStack.Screen
                  name="ReturnAddresses"
                  component={ReturnAddressesScreen}
                />
                <RootStack.Screen
                  name="ReturnPolicies"
                  component={PoliciesScreen}
                />
                <RootStack.Screen
                  name="ReturnOrderDetail"
                  component={ReturnOrderDetailScreen}
                />
                <RootStack.Screen
                  name="PaymentOnline"
                  component={PaymentOnlineScreen}
                />
                <RootStack.Screen
                  name="Favourite"
                  component={FavouriteScreen}
                />
                <RootStack.Screen
                  name="EditRating"
                  component={EditRatingScreen}
                />
              </>
            )}
          </RootStack.Navigator>
        </LostConnectionScreen>
      </NavigationContainer>
    </>
  );
};

export default RootStackScreens;
