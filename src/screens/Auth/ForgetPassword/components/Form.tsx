import React from 'react';
import Button from 'components/Button';
import {Formik} from 'formik';
import {forget_initial_values} from 'src/Formik/initialValues';
import {ForgetSchema} from 'src/Formik/schema';
import MobileInput from 'components/MobileInput';
import {styles} from '../styles';
import {useAppDispatch, useAppSelector} from 'store/store';
import AuthThunks from 'store/auth/thunks';
import {useNavigation} from '@react-navigation/native';
import {selectForget} from 'store/auth';

const Form = () => {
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
    Forget && navigation.navigate('OTP', {type: 'Forget', mobile});
  }, [Forget]);
  return (
    <>
      <Formik
        initialValues={forget_initial_values}
        validationSchema={ForgetSchema}
        onSubmit={values => {
          setMobile(`${country_code}${parseInt(values.mobile)}`);
          setLoad(true);
          const data = {
            mobile: `${country_code}${parseInt(values.mobile)}`,
          };
          dispatch(AuthThunks.doForgetPassword(data)).then(() =>
            setLoad(false),
          );
        }}>
        {props => (
          <>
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
