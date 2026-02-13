import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { LogOutImg } from 'assets/images'
import { styles } from '../styles'
import Button from 'components/Button'
import AuthSlice from 'store/auth'
import { useAppDispatch } from 'store/store'
import { useNavigation } from '@react-navigation/native'
import AppSlice from 'store/app'
import AsyncStorage from '@react-native-async-storage/async-storage'
import GeneralSlice from 'store/general'

const LogOutModal = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={LogOutImg} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>عايز تخرج ليه بس</Text>
                <Text style={styles.SuccessSubTitle}>لو خرجت مش هتعرف تطلب يامعلم :”)</Text>
                <View style={[styles.RowBettween, { width: '100%' }]}>
                    <Button TitleStyle={{ fontSize: 10 }} NotFill Title='مافيش حل تاني للاسف' onPress={() => {
                        setIsVisable(false)
                        setTimeout(() => {
                            AsyncStorage.setItem('USER_TOKEN', '')
                            dispatch(AuthSlice.logout())
                            dispatch(AppSlice.logout())
                            dispatch(AuthSlice.chnageIsAuth(false))
                            dispatch(GeneralSlice.changeBack(false))
                            navigation.replace('Auth')
                        }, 400);
                    }} style={{ width: '47%', height: 50 }} />
                    <Button Title='خلاص مش هخرج' onPress={() => { setIsVisable(false) }} style={{ width: '47%', height: 50 }} />
                </View>
            </View>
        </RnModal>
    )
}

export default LogOutModal