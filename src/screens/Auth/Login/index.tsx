import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {styles} from './styles';
import TitleBackHeader from 'components/TitleBackHeader';
import SkipButton from 'components/SkipButton';
import Form from './components/Form';
import {Platform, Text, View} from 'react-native';
import SocialButton from 'components/SocialButton';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {useNavigation} from '@react-navigation/native';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthSlice, {selectRegisterSocial} from 'store/auth';
import {googleSignIn} from 'theme/Social';
import {getToken} from 'theme/HF';
import DeleteModal from 'screens/App/Profile/Ratings/components/DeleteModal';

const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const [device_token, setDeviceToken] = React.useState('');
  const [userData, setUserData] = React.useState({});
  const RegisterSocial = useAppSelector(selectRegisterSocial);
  React.useEffect(() => {
    getToken(setDeviceToken);
    dispatch(AuthSlice.chnageChanged(false));
    dispatch(AuthSlice.chnageForget(false));
    dispatch(AuthSlice.chnageSignedUp(false));
    dispatch(AuthSlice.chnageVerified(false));
  }, []);
  React.useEffect(() => {
    RegisterSocial && navigation.navigate('CompleteSocial', {userData});
  }, [RegisterSocial]);
  return (
    <SafeAreaView style={styles.Container} edges={['top']}>
      <KeyboardAwareScrollView
        enableOnAndroid={true}
        extraScrollHeight={0}
        contentContainerStyle={{flexGrow: 1}}
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}>
        <SkipButton />
        <Text style={styles.Title}>تسجيل الدخول</Text>
        <Form />
        <DeleteModal />
        <Text style={styles.SocialTitle}>سجل دخولك اسرع من هنا</Text>
        <View style={styles.SocialContainer}>
          <SocialButton
            onPress={() => {
              googleSignIn(dispatch, setUserData, {device_token: device_token});
            }}
            Type="Google"
          />
        </View>
        <Text style={styles.HaveAccount1}>
          عايز تعمل حساب جديد ؟{' '}
          <Text
            onPress={() => navigation.navigate('Regist')}
            style={styles.HaveAccount2}>
            انشاء حساب جديد
          </Text>
        </Text>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default LoginScreen;
