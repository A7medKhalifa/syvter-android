import React from 'react'
import { Formik } from 'formik'
import { newPassword_initial_values } from 'src/Formik/initialValues'
import { NewPasswordSchema } from 'src/Formik/schema'
import CustomInput from 'components/CustomInput'
import Button from 'components/Button'
import { styles } from '../styles';
import SuccesReset from './SuccesVerify'
import AuthThunks from 'store/auth/thunks'
import { useAppDispatch, useAppSelector } from 'store/store'
import { useNavigation } from '@react-navigation/native'
import { selectChanged } from 'store/auth'


const Form = ({ mobile }: any) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const Changed = useAppSelector(selectChanged)
    const [load, setLoad] = React.useState(false)
    const [isVisible, setIsVisible] = React.useState(false)

    React.useEffect(() => {
        Changed && setIsVisible(true)
    }, [Changed])
    return (
        <Formik
            initialValues={newPassword_initial_values}
            validationSchema={NewPasswordSchema}
            onSubmit={values => {
                setLoad(true)
                const data = {
                    _method: "PATCH",
                    mobile: mobile,
                    password: values.password,
                    password_confirmation: values.confirmPassword,
                    device_token: 'EEEEEE'
                }
                dispatch(AuthThunks.doConfirmPassword(data)).then(() => {
                    setLoad(false)
                })
            }}>
            {props => (
                <>
                    <SuccesReset isVisible={isVisible} setIsVisable={setIsVisible} />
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
                    <Button
                        load={load}
                        Title='تاكيد'
                        style={styles.Button}
                        onPress={() => props.handleSubmit()}
                    />
                </>
            )}
        </Formik>
    )
}

export default Form