import {View, Text, TextInputProps, TouchableOpacity} from 'react-native';
import React from 'react';
import {Colors} from 'theme/colors';
import CountryPicker from 'react-native-country-picker-modal';
import {TextInput} from 'react-native';
import {styles} from './styles';
import {Chevron} from 'assets/svgs';

const MobileInput = ({
  Label,
  values,
  handleChange,
  handleBlur,
  touched,
  errors,
  placeholder,
  setData,
  maxLength,
  country_cc2,
  country_code,
  ...props
}: {
  Label?: any;
  values: any;
  handleChange: any;
  handleBlur?: any;
  touched?: any;
  errors?: any;
  setData?: any;
  maxLength?: number;
  country_code?: any;
  country_cc2?: any;
} & TextInputProps) => {
  const [show, setShow] = React.useState(false);
  return (
    <>
      <View style={styles.MainContainer}>
        <View
          style={[
            styles.Container,
            {
              marginBottom: errors[Label] && touched[Label] ? 12 : 20,
              borderColor:
                errors[Label] && touched[Label] ? Colors.error : Colors.border,
              backgroundColor:
                errors[Label] && touched[Label] ? Colors.tommeto : Colors.white,
            },
          ]}>
          <TextInput
            {...props}
            value={values[Label]}
            placeholder={placeholder}
            maxLength={maxLength}
            style={[
              styles.Input,
              {textAlign: values[Label]?.length > 0 ? 'left' : 'right'},
            ]}
            placeholderTextColor={Colors.dWhite}
            onChangeText={handleChange(Label)}
            keyboardType="number-pad"
          />
        </View>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setShow(true)}
          style={[
            styles.CodeContainer,
            {marginBottom: errors[Label] && touched[Label] ? 12 : 20},
          ]}>
          <CountryPicker
            withFilter
            withFlagButton={true}
            withCallingCodeButton={false}
            countryCode={country_cc2}
            onSelect={(country: any) => {
              setData((prev: any) => ({
                ...prev,
                country_cc2: country.cca2,
                country_code: country.callingCode[0],
              }));
            }}
            onClose={() => setShow(false)}
            onOpen={() => setShow(true)}
            visible={show}
          />
          <Text style={styles.CodeText}>+{country_code}</Text>
        </TouchableOpacity>
      </View>
      {errors[Label] && touched[Label] && (
        <Text style={[styles.error]}>{errors[Label]}</Text>
      )}
    </>
  );
};

export default MobileInput;
