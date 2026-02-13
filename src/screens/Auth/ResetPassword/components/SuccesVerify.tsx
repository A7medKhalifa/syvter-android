import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { ResetSuccess } from 'assets/images'
import { styles } from '../styles'
import Button from 'components/Button'
import { useNavigation } from '@react-navigation/native'
import { useAppDispatch } from 'store/store'
import AuthSlice from 'store/auth'

const SuccesReset = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const navigation = useNavigation<any>()
    const dispatch = useAppDispatch()
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={ResetSuccess} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>مبروك غيرت كلمة السر :)</Text>
                <Text style={styles.SuccessSubTitle}>محدش يعرف كلمة السر غيرك بقا علشان ممكن يطلب وانت مش موجود ..</Text>
                <Button
                    Title='تسجيل الدخول'
                    onPress={() => {
                        setIsVisable(false)
                        setTimeout(() => {
                            navigation.navigate('Login')
                            dispatch(AuthSlice.chnageChanged(false))
                        }, 200);
                    }}
                />
            </View>
        </RnModal>
    )
}

export default SuccesReset