import {View, Text, Image, TouchableOpacity} from 'react-native';
import React from 'react';
import {styles} from '../styles';
import {Location, Notification} from 'assets/svgs';
import {selectIsAuth, selectUserData} from 'store/auth';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation} from '@react-navigation/native';
import AuthModal from 'components/AuthModal';
import {Avatar} from 'assets/images';

const Header = () => {
  const [isVisible, setIsVisable] = React.useState(false);
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const user = useAppSelector(selectUserData);
  const isAuth = useAppSelector(selectIsAuth);
  return (
    <View style={styles.HeaderContainer}>
      <AuthModal isVisible={isVisible} setIsVisable={setIsVisable} />
      <Notification
        onPress={() => {
          isAuth ? navigation.navigate('Notification') : setIsVisable(true);
        }}
      />
      <View style={styles.HeadDetailContainer}>
        <View style={styles.HeadTextContainer}>
          <TouchableOpacity
            activeOpacity={isAuth ? 0.8 : 1}
            onPress={() => isAuth && navigation.navigate('EditProfile')}>
            <Text style={styles.HeadName}>
              {isAuth ? user?.name : 'مرحبا بك'}
            </Text>
          </TouchableOpacity>
          {isAuth && (
            <View style={styles.HeadLocationContainer}>
              <Text style={styles.HeadDummyLocationText}>
                نحن فى انتظار طلباتك طوال اليوم ..
              </Text>
            </View>
          )}
        </View>
        {isAuth ? (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('EditProfile')}>
            <Image source={{uri: user?.image}} style={styles.Avatar} />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setIsVisable(true)}>
            <Image source={Avatar} style={styles.Avatar} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
