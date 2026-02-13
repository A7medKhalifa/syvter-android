import React from 'react';
import Button from 'components/Button';
import {Formik} from 'formik';
import {SocialRegister} from 'src/Formik/initialValues';
import {SocialSchema} from 'src/Formik/schema';
import MobileInput from 'components/MobileInput';
import {styles} from '../styles';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthThunks from 'store/auth/thunks';
import {useNavigation} from '@react-navigation/native';
import {selectForget} from 'store/auth';
import CustomInput from 'components/CustomInput';

const Form = ({userData}: {userData?: any}) => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const [load, setLoad] = React.useState(false);
  const [mobile, setMobile] = React.useState('');
  const Forget = useAppSelector(selectForget);
  const [{country_code, country_cc2}, setData] = React.useState({
    country_cc2: 'EG',
    country_code: '20',
  });

  React.useEffect(() => {
    Forget && navigation.navigate('OTP', {type: 'not', mobile});
  }, [Forget]);
  return (
    <>
      <Formik
        initialValues={SocialRegister}
        validationSchema={SocialSchema}
        onSubmit={values => {
          setMobile(`${country_code}${parseInt(values.mobile)}`);
          setLoad(true);
          dispatch(
            AuthThunks.doSocialRegister({
              name:
                userData?.social_type == 'apple'
                  ? values?.name
                  : userData?.name,
              email: userData?.social_type == 'apple' ? null : userData?.email,
              image: userData?.social_type == 'apple' ? null : userData?.image,
              device_token: userData?.device_token,
              social_type: userData?.social_type, // apple - google
              mobile: `${country_code}${parseInt(values.mobile)}`,
              social_token: userData?.social_token,
            }),
          ).then(() => setLoad(false));
        }}>
        {props => (
          <>
            <CustomInput
              {...props}
              Label={'name'}
              placeholder={'اسم الجميل اي'}
            />
            <MobileInput
              {...props}
              Label={'mobile'}
              setData={setData}
              country_cc2={country_cc2}
              placeholder="رقم تلفونك"
              country_code={country_code}
            />
            <Button
              load={load}
              Title="تاكيد"
              onPress={() => {
                props.handleSubmit();
              }}
              style={styles.Button}
            />
          </>
        )}
      </Formik>
    </>
  );
};

export default Form;
