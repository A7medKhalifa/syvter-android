import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import styles from './styles';
import {
  CartScreen,
  CategoriesScreen,
  HomeScreen,
  FavouriteScreen,
  ProfileScreen,
} from 'screens/App';
import {
  ActiveHome,
  DeActiveHome,
  ActiveCategory,
  DeActiveCategory,
  ActiveCart,
  DeActiveCart,
  ActiveFav,
  DeActiveFav,
  ActiveSettings,
  DeActiveSettings,
} from 'assets/svgs';
import {TouchableOpacity, View} from 'react-native';
import AppThunks from 'store/app/thunks';
import {useAppDispatch} from 'store/store';
import AppSlice from 'store/app';
import {useNavigation} from '@react-navigation/native';
import ReelsScreen from 'screens/App/Reels';

const BottomTab = createBottomTabNavigator();
export default function BottomTabs() {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  return (
    <BottomTab.Navigator
      initialRouteName="Home"
      screenOptions={() => ({
        headerShown: false,
        tabBarStyle: styles.tabBarStyle,
      })}>
      <BottomTab.Screen
        name={'Profile'}
        component={ProfileScreen}
        options={{
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <View style={styles.Button}>
                <ActiveSettings />
              </View>
            ) : (
              <View style={styles.Button}>
                <DeActiveSettings />
              </View>
            ),
        }}
      />
      <BottomTab.Screen
        name={'Reels'}
        component={ReelsScreen}
        initialParams={{product_id: null, type: 'Home', reel_id: null}}
        options={{
          title: '',
          tabBarStyle: {
            display: 'none',
          },
          tabBarIcon: ({focused}) =>
            focused ? (
              <View style={styles.Button}>
                <ActiveFav />
              </View>
            ) : (
              <View style={styles.Button}>
                <DeActiveFav />
              </View>
            ),
        }}
      />
      <BottomTab.Screen
        name={'Cart'}
        component={CartScreen}
        options={{
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <View style={styles.Button}>
                <ActiveCart />
              </View>
            ) : (
              <View style={styles.Button}>
                <DeActiveCart />
              </View>
            ),
        }}
      />
      <BottomTab.Screen
        name={'Categories'}
        component={CategoriesScreen}
        options={{
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <View style={styles.Button}>
                <ActiveCategory />
              </View>
            ) : (
              <View style={styles.Button}>
                <DeActiveCategory />
              </View>
            ),
        }}
      />

      <BottomTab.Screen
        name={'Home'}
        listeners={{
          tabPress: e => {
            dispatch(AppSlice.changeRefreshHome(true));
            dispatch(AppThunks.doGetHomeData()).then(() => {
              dispatch(AppSlice.changeRefreshHome(false));
            });
          },
        }}
        component={HomeScreen}
        options={{
          title: '',
          tabBarIcon: ({focused}) =>
            focused ? (
              <View style={styles.Button}>
                <ActiveHome />
              </View>
            ) : (
              <View style={styles.Button}>
                <DeActiveHome />
              </View>
            ),
        }}
      />
    </BottomTab.Navigator>
  );
}
