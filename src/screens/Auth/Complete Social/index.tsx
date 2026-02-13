import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import Form from './components/Form'
import { Text } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useNavigation, useRoute } from '@react-navigation/native'
import { useAppDispatch } from 'store/store'
import AuthSlice from 'store/auth'

const CompleteSocialScreen = () => {
    const { userData }: any = useRoute().params
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    React.useEffect(() => {
        const RenderFunction = navigation.addListener('focus', () => {
            dispatch(AuthSlice.chnageRegisterSocial(false))
        })
        return RenderFunction
    }, [navigation])
    return (
        <SafeAreaView style={styles.Container} edges={['top']}>
            <KeyboardAwareScrollView
                enableOnAndroid={true}
                extraScrollHeight={0}
                contentContainerStyle={{ flexGrow: 1 }}
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}>
                <TitleBackHeader />
                <Text style={styles.Title}> آكد رقمك !</Text>
                <Text style={styles.subTitle}>سهلة دخل رقمك  عندنا كود ..</Text>
                <Form userData={userData} />
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}

export default CompleteSocialScreen