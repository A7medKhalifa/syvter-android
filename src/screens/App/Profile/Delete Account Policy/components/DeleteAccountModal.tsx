import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { LogOutImg } from 'assets/images'
import { styles } from '../style'
import Button from 'components/Button'
import { useAppDispatch } from 'store/store'
import AuthThunks from 'store/auth/thunks'
import { useNavigation } from '@react-navigation/native'
import AuthSlice from 'store/auth'

const DeleteAccountModal = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const [load, setLoad] = React.useState(false)
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={LogOutImg} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>فكر تاني بجد</Text>
                <Text style={styles.SuccessSubTitle}>نحن نعتبر وجودك أمرًا مهمًا بالنسبة لنا، ونود دعوتك للتفكير مرة أخرى في حال كانت لديك أي مشكلة. فريق الدعم لدينا جاهز لمساعدتك وننتظر بفارغ الصبر لخدمتك</Text>
                <View style={[styles.RowBettween, { width: '100%' }]}>
                    <Button load={load} TitleStyle={{ fontSize: 10 }} NotFill Title='تاكيد الحذف' onPress={() => {
                        setLoad(true)
                        dispatch(AuthThunks.doDeleteAccount()).then(() => {
                            setLoad(false)
                            setIsVisable(false)
                            setTimeout(() => {
                                dispatch(AuthSlice.logout())
                                dispatch(AuthSlice.chnageIsAuth(false))
                                navigation.replace('Auth')
                            }, 500);
                        })
                    }} style={{ width: '47%', height: 50 }} />
                    <Button Title='لا . خلاص' onPress={() => { setIsVisable(false) }} style={{ width: '47%', height: 50 }} />
                </View>
            </View>
        </RnModal>
    )
}

export default DeleteAccountModal