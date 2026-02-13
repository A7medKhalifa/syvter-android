import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { RegistSuccess } from 'assets/images'
import { styles } from '../styles'
import Button from 'components/Button'
import { useAppDispatch } from 'store/store'
import AuthSlice from 'store/auth'

const SuccesVerify = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const dispatch = useAppDispatch()
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={RegistSuccess} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>مبروك معاك حساب دلوقتي </Text>
                <Text style={styles.SuccessSubTitle}>تم تسجيل حسابك عندنا سجل دخولك بقا علشان تطلب شوية بوكسات رايقه</Text>
                <Button
                    Title='الصفحة الرئيسية'
                    onPress={() => {
                        setIsVisable(false)
                        setTimeout(() => {
                            dispatch(AuthSlice.chnageIsAuth(true))
                            dispatch(AuthSlice.chnageDoneOTP(false))
                        }, 500);
                    }}
                />
            </View>
        </RnModal>
    )
}

export default SuccesVerify