import {Text, View} from 'react-native';
import React from 'react';
import {Formik} from 'formik';
import {login_initial_values} from 'src/Formik/initialValues';
import {LoginSchema} from 'src/Formik/schema';
import CustomInput from 'components/CustomInput';
import Button from 'components/Button';
import MobileInput from 'components/MobileInput';
import {styles} from '../styles';
import Fonts from 'theme/fonsFamily';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthThunks from 'store/auth/thunks';
import {useNavigation} from '@react-navigation/native';
import {selectForget} from 'store/auth';
import {getToken} from 'theme/HF';

const Form = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const Forget = useAppSelector(selectForget);
  const [mobile, setMobile] = React.useState<any>();
  const [load, setLoad] = React.useState(false);
  const [{country_code, country_cc2}, setData] = React.useState({
    country_cc2: 'EG',
    country_code: '20',
  });
  const [device_token, setDeviceToken] = React.useState('');
  React.useEffect(() => {
    getToken(setDeviceToken);
    Forget && navigation.navigate('OTP', {type: 'not', mobile});
  }, [Forget]);

  return (
    <Formik
      initialValues={login_initial_values}
      validationSchema={LoginSchema}
      onSubmit={values => {
        setLoad(true);
        const data = {
          mobile: `${country_code}${parseInt(values.mobile)}`,
          password: values.password,
          device_token: device_token,
        };
        dispatch(AuthThunks.doSignIn(data)).then((res: any) => {
          setLoad(false);
          if (res?.payload?.data?.message == 'لازم تأكد الرقم الاول') {
            setMobile(`${country_code}${parseInt(values.mobile)}`);
            const formData = new FormData();
            formData.append(
              'mobile',
              `${country_code}${parseInt(values.mobile)}`,
            );
            dispatch(AuthThunks.doForgetPassword(formData));
          }
        });
      }}>
      {props => (
        <>
          <View>
            <MobileInput
              {...props}
              Label={'mobile'}
              setData={setData}
              country_cc2={country_cc2}
              placeholder="رقم تلفونك"
              country_code={country_code}
            />
            <CustomInput
              {...props}
              Label={'password'}
              placeholder={'كلمة السر اي '}
              secureTextEntry
            />
            <Text
              onPress={() => navigation.navigate('ForgetPassword')}
              style={styles.ChangePasswordText}>
              تغيير كلمة السر
            </Text>
            <Button
              load={load}
              Title="دخول"
              onPress={() => props.handleSubmit()}
              style={styles.button}
            />
          </View>
        </>
      )}
    </Formik>
  );
};

export default Form;
