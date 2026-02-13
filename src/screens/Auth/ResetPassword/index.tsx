import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import Form from './components/Form'
import { Text } from 'react-native'
import TitleBackHeader from 'components/TitleBackHeader'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useAppDispatch } from 'store/store'
import AuthSlice from 'store/auth'
import { useRoute } from '@react-navigation/native'

const ResetPasswordScreen = () => {
    const { mobile }: any = useRoute().params
    const dispatch = useAppDispatch()
    React.useEffect(() => {
        dispatch(AuthSlice.chnageVerified(false))
    }, [])
    return (
        <SafeAreaView style={styles.Container} edges={['top']}>
            <KeyboardAwareScrollView
                enableOnAndroid={true}
                extraScrollHeight={0}
                contentContainerStyle={{ flexGrow: 1 }}
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}>
                <TitleBackHeader />
                <Text style={styles.Title}>اعمل كلمة سر جديده</Text>
                <Text style={styles.subTitle}>يرجى اضافة كلمة سر جديده للحفاظ على بياناتك حسابك ..</Text>
                <Form mobile={mobile} />
            </KeyboardAwareScrollView>

        </SafeAreaView>
    )
}

export default ResetPasswordScreen