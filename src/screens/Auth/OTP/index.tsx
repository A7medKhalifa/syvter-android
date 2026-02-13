import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import Form from './components/Form'
import { Text } from 'react-native'
import { useAppDispatch } from 'store/store'
import AuthSlice from 'store/auth'
import { useRoute } from '@react-navigation/native'

const OTPScreen = () => {
    const { type, mobile }: any = useRoute().params
    const dispatch = useAppDispatch()
    React.useEffect(() => {
        dispatch(AuthSlice.chnageSignedUp(false))
        dispatch(AuthSlice.chnageForget(false))
    }, [])
    return (
        <SafeAreaView style={styles.Container} edges={['top']}>
            <TitleBackHeader />
            <Text style={styles.Title}>تاكيد رقم الهاتف</Text>
            <Text style={styles.subTitle}>رمز التحقق هيجيلك على رقم الواتساب ..</Text>
            <Form type={type} mobile={mobile}  />
        </SafeAreaView>
    )
}

export default OTPScreen