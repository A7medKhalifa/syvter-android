import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import Form from './components/Form'
import { Text } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'

const ForgetPasswordScreen = () => {
    return (
        <SafeAreaView style={styles.Container} edges={['top']}>
            <KeyboardAwareScrollView
                enableOnAndroid={true}
                extraScrollHeight={0}
                contentContainerStyle={{ flexGrow: 1 }}
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}>
                <TitleBackHeader />
                <Text style={styles.Title}>نسيت كلمة السر ؟</Text>
                <Text style={styles.subTitle}>سهلة دخل رقمك المسجل عندنا وهيجيلك كود تغير كلمة السر ..</Text>
                <Form />
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default ForgetPasswordScreen