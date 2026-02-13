import React from 'react';
import {Formik} from 'formik';
import {register_initial_values} from 'src/Formik/initialValues';
import {RegistSchema} from 'src/Formik/schema';
import CustomInput from 'components/CustomInput';
import Button from 'components/Button';
import MobileInput from 'components/MobileInput';
import {styles} from '../styles';
import AuthThunks from 'store/auth/thunks';
import {useAppDispatch, useAppSelector} from 'store/store';
import {selectSignedUp} from 'store/auth';
import {useNavigation} from '@react-navigation/native';
import {getToken} from 'theme/HF';
import {Linking, Text} from 'react-native';
import Condetions from './Condetions';

const Form = () => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const SignedUp = useAppSelector(selectSignedUp);
  const [mobile, setMobile] = React.useState('');
  const [load, setLoad] = React.useState(false);
  const [condetionsVisable, setCondetionsVisable] = React.useState(false);
  const [{country_code, country_cc2}, setData] = React.useState({
    country_cc2: 'EG',
    country_code: '20',
  });
  const [device_token, setDeviceToken] = React.useState('');
  React.useEffect(() => {
    getToken(setDeviceToken);
    SignedUp && navigation.navigate('OTP', {type: 'not', mobile});
  }, [SignedUp]);
  return (
    <Formik
      initialValues={register_initial_values}
      validationSchema={RegistSchema}
      onSubmit={values => {
        setLoad(true);
        setMobile(`${country_code}${parseInt(values.mobile)}`);
        const data = {
          name: values.name,
          mobile: `${country_code}${parseInt(values.mobile)}`,
          password: values.password,
          password_confirmation: values.confirmPassword,
          device_token: device_token,
        };
        dispatch(AuthThunks.doSignUp(data)).then(() => setLoad(false));
      }}>
      {props => (
        <>
          <Condetions
            condetionsVisable={condetionsVisable}
            setCondetionsVisable={setCondetionsVisable}
          />
          <CustomInput {...props} Label={'name'} placeholder={'أدخل اسمك'} />
          <MobileInput
            {...props}
            Label={'mobile'}
            setData={setData}
            country_cc2={country_cc2}
            placeholder="رقم هاتفك المحمول"
            country_code={country_code}
          />
          <CustomInput
            {...props}
            Label={'password'}
            placeholder={'كلمة سر علشان السرقة..'}
            secureTextEntry
          />
          <CustomInput
            {...props}
            Label={'confirmPassword'}
            placeholder={'دخل كلمة السر تاني علشان تحفظها :”)'}
            secureTextEntry
          />
          <Text style={styles.Text}>
            بتسجيلك فإنك توافق علي{' '}
            <Text
              onPress={() => {
                Linking.openURL('https://syvter.com/terms');
              }}
              style={styles.Text2}>
              الشروط والاحكام
            </Text>
          </Text>
          <Button
            load={load}
            Title="انضم للحبايب"
            style={styles.Button}
            onPress={() => props.handleSubmit()}
          />
        </>
      )}
    </Formik>
  );
};

export default Form;
