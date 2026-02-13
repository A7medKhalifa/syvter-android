import {Text, TextInput, View} from 'react-native';
import React from 'react';
import {Formik} from 'formik';
import {AddFriendAdressSchema} from 'src/Formik/schema';
import CustomInput from 'components/CustomInput';
import Button from 'components/Button';
import DropDown from 'components/DropDown';
import {styles} from '../styles';
import {Colors} from 'theme/colors';
import {useAppDispatch, useAppSelector} from 'store/store';
import GeneralSlice, {
  selectAreas,
  selectCities,
  selectCountries,
} from 'store/general';
import GeneralThunks from 'store/general/thunks';
import {selectDone} from 'store/app';
import {useNavigation} from '@react-navigation/native';
import AuthThunks from 'store/auth/thunks';
import {AddLocation} from 'assets/svgs';
import MobileInput from 'components/MobileInput';

const Form = ({data, route}: {data?: any; route?: any}) => {
  const navigation = useNavigation<any>();
  const dispatch = useAppDispatch();
  const Countries = useAppSelector(selectCountries);
  const Cities = useAppSelector(selectCities);
  const Areas = useAppSelector(selectAreas);
  const Changed = useAppSelector(selectDone);
  const [countryId, setCountryId] = React.useState<any>(data?.country?.id);
  const [cityId, setCityId] = React.useState<any>(data?.city?.id);
  const [areaId, setAreaId] = React.useState<any>(data?.area?.id);
  const [{country_code, country_cc2}, setData] = React.useState({
    country_cc2: 'EG',
    country_code: '20',
  });
  React.useEffect(() => {
    dispatch(GeneralThunks.doGetCountries());
  }, [countryId]);

  React.useEffect(() => {
    countryId != undefined && dispatch(GeneralThunks.doGetCities(countryId));
  }, [countryId]);

  React.useEffect(() => {
    countryId != data?.country?.id && setCityId(null);
  }, [countryId]);

  React.useEffect(() => {
    cityId != undefined && dispatch(GeneralThunks.doGetAreas(cityId));
  }, [cityId]);

  React.useEffect(() => {
    cityId != data?.city?.id && setAreaId(null);
  }, [cityId]);

  React.useEffect(() => {
    Changed && (dispatch(AuthThunks.doGetMyProfile()), navigation.goBack());
  }, [Changed]);
  return (
    <Formik
      initialValues={{
        name: data?.name,
        // email: data?.email,
        mobile: data?.mobile,
        label: data?.label,
        country: data?.country == '' ? '' : data?.country,
        city: data?.city == '' ? '' : data?.city,
        area: data?.area == '' ? '' : data?.area,
        description: data?.description,
      }}
      validationSchema={AddFriendAdressSchema}
      onSubmit={values => {
        dispatch(GeneralSlice.changeToFriendData(values));
        navigation?.replace('ListOptions', {
          data: route?.data,
          price: route?.price,
          GiftWrapsId: route?.GiftWrapsId,
        });
      }}>
      {(props: any) => (
        <>
          <View>
            <CustomInput
              {...props}
              Label={'name'}
              placeholder={'اسم المستلم'}
              maxLength={15}
            />
            <MobileInput
              {...props}
              Label={'mobile'}
              setData={setData}
              placeholder="رقم الهاتف"
              country_cc2={country_cc2}
              country_code={country_code}
            />
            {/* <CustomInput
              {...props}
              Label={'email'}
              rightIcon={<AddLocation />}
              placeholder={'عنوان البريد الإلكتروني للمستلم'}
            /> */}
            <CustomInput
              {...props}
              Label={'label'}
              rightIcon={<AddLocation />}
              placeholder={'اسم العنوان “ المنزل “ المكتب ..'}
              maxLength={15}
            />
            <DropDown
              {...props}
              data={Countries}
              Label={'country'}
              placeholder={'الدوله'}
              setId={setCountryId}
              ind={countryId}
            />
            <DropDown
              {...props}
              data={Cities}
              Label={'city'}
              placeholder={'المدينة'}
              setId={setCityId}
              ind={cityId}
            />
            <DropDown
              {...props}
              data={Areas}
              Label={'area'}
              placeholder={'المنطقة'}
              setId={setAreaId}
              ind={areaId}
            />
            <TextInput
              style={[
                styles.input,
                {
                  borderColor:
                    props.errors.description && props?.touched.description
                      ? Colors.error
                      : Colors.border,
                  backgroundColor:
                    props.errors.description && props?.touched.description
                      ? Colors.tommeto
                      : Colors.white,
                },
              ]}
              placeholder="رسالة الى المستلم ( تكتب على بطاقة التهنئة )"
              value={props.values.description}
              placeholderTextColor={'#B0B0B0'}
              onChangeText={text => props.setFieldValue('description', text)}
              multiline={true}
              underlineColorAndroid="transparent"
            />
            {props.errors.description && props?.touched.description && (
              <Text style={[styles.error]}>{props.errors.description}</Text>
            )}
            <Button
              // load={load}
              Title={
                data == null ? 'تاكيد بيانات المستلم' : 'تعديل بيانات المستلم'
              }
              onPress={() => {
                props.handleSubmit();
              }}
              style={{
                marginTop: 10,
              }}
            />
          </View>
        </>
      )}
    </Formik>
  );
};

export default Form;
