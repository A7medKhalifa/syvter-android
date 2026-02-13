import React from 'react';
import Button from 'components/Button';
import {Formik} from 'formik';
import {EditProfileSchema} from 'src/Formik/schema';
import {styles} from '../styles';
import {useAppDispatch, useAppSelector} from 'store/store';
import {useNavigation} from '@react-navigation/native';
import {selectEdited, selectUserData} from 'store/auth';
import {Image, ImageBackground, TouchableOpacity, View} from 'react-native';
import {Camera} from 'assets/svgs';
import CustomInput from 'components/CustomInput';
import {pickImageFromGallary} from 'theme/HF';
import AuthThunks from 'store/auth/thunks';
import {DeleteAccountButton} from 'assets/images';

const Form = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<any>();
  const [load, setLoad] = React.useState(false);
  const [avatarLoad, setAvatarLoad] = React.useState(false);
  const [avatar, setAvatar] = React.useState<any>(null);
  const User = useAppSelector(selectUserData);
  const Edited = useAppSelector(selectEdited);

  React.useEffect(() => {
    Edited && navigation.goBack();
  }, [Edited]);

  return (
    <>
      <Formik
        initialValues={{
          name: User?.name,
        }}
        validationSchema={EditProfileSchema}
        onSubmit={values => {
          setLoad(true);
          const formdata: any = new FormData();
          formdata.append('_method', 'PATCH');
          formdata.append('name', values?.name);
          {
            avatar != null &&
              formdata.append('image', {
                uri: `file://${avatar?.path}`,
                type: avatar?.mime,
                name: avatar?.filename,
              });
          }

          dispatch(AuthThunks.doEditProfile(formdata)).then(() => {
            dispatch(AuthThunks.doGetMyProfile()).then(() => {
              setLoad(false);
            });
          });
        }}>
        {props => (
          <>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() =>
                pickImageFromGallary(
                  setAvatar,
                  false,
                  1,
                  dispatch,
                  setAvatarLoad,
                  true,
                )
              }>
              <ImageBackground
                source={{uri: avatar == null ? User?.image : avatar?.path}}
                resizeMode="cover"
                imageStyle={{borderRadius: 150}}
                style={styles.Avatar}>
                <Camera style={styles.Camera} />
              </ImageBackground>
            </TouchableOpacity>

            <CustomInput
              {...props}
              Label={'name'}
              placeholder={'اسم الجميل اي'}
            />
            <TouchableOpacity
              style={styles.DeleteAccountButton}
              activeOpacity={0.8}
              onPress={() => {
                navigation.navigate('DeleteAccountPolicy');
              }}>
              <Image
                source={DeleteAccountButton}
                style={styles.DeleteAccountButton}
              />
            </TouchableOpacity>
            <View style={styles.RowBettween}>
              <Button
                NotFill
                Title="الغاء"
                onPress={() => {
                  navigation.goBack();
                }}
                style={styles.Button}
              />
              <Button
                load={load}
                Title="حفظ"
                onPress={() => {
                  props.handleSubmit();
                }}
                style={styles.Button}
              />
            </View>
          </>
        )}
      </Formik>
    </>
  );
};

export default Form;
