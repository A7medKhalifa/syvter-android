import React from 'react'
import Button from 'components/Button';
import { Formik } from 'formik';
import { EditPasswordSchema } from 'src/Formik/schema';
import { styles } from '../styles';
import { useAppDispatch, useAppSelector } from 'store/store';
import { useNavigation } from '@react-navigation/native';
import { selectEdited } from 'store/auth';
import { Image, ScrollView, Text, View } from 'react-native';
import { ChangePassIcon } from 'assets/svgs';
import CustomInput from 'components/CustomInput';
import AuthThunks from 'store/auth/thunks';
import { DeleteAccountButton } from 'assets/images';
import { changepass_initial_values } from 'src/Formik/initialValues';


const Form = () => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const [load, setLoad] = React.useState(false)
    const Edited = useAppSelector(selectEdited)

    React.useEffect(() => {
        Edited && navigation.goBack()
    }, [Edited])

    return (
        <>
            <Formik
                initialValues={changepass_initial_values}
                validationSchema={EditPasswordSchema}
                onSubmit={values => {
                    setLoad(true)
                    const formdata: any = new FormData();
                    formdata.append('old_password', values.oldPassword)
                    formdata.append('password', values.password)
                    formdata.append('password_confirmation', values.confirmPassword)

                    dispatch(AuthThunks.doEditPassword(formdata)).then(() => { setLoad(false) });
                }}>
                {props => (
                    <View style={styles.DataContainer}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <ChangePassIcon style={styles.ChangePassIcon} />
                            <Text style={styles.Title}>تغيير كلمة السر ..</Text>
                            <CustomInput
                                {...props}
                                Label={'oldPassword'}
                                placeholder={'كلمة السر القديمة'}
                                secureTextEntry
                            />
                            <CustomInput
                                {...props}
                                Label={'password'}
                                placeholder={'كلمة السر الجديده'}
                                secureTextEntry
                            />
                            <CustomInput
                                {...props}
                                Label={'confirmPassword'}
                                placeholder={'دخل كلمة السر تاني '}
                                secureTextEntry
                            />
                            <Button
                                load={load}
                                Title='تاكيد'
                                onPress={() => { props.handleSubmit() }}
                                style={styles.Button}
                            />

                        </ScrollView>

                    </View>

                )}
            </Formik>

        </>
    )
}

export default Form