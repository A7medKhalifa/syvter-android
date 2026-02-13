import { View, Text, Image } from 'react-native'
import React from 'react'
import ReactNativeModal from 'react-native-modal'
import { useAppDispatch } from 'store/store';
import Button from 'components/Button';
import { styles } from '../styles';
import { SuccessPayImg } from 'assets/images';
import { useNavigation } from '@react-navigation/native';
import AppSlice from 'store/app';

const SuccessPay = ({
    isVisible,
}: {
    isVisible?: boolean;
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    return (
        <ReactNativeModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={SuccessPayImg} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>مبروك ياعم دفعت خلاص</Text>
                <Text style={styles.SuccessSubTitle}>تم الدفع بنجاح و بنعمل الطلب وعليه توصية جامده وهيوصل فى الميعاد المحدد كمان  ❤️</Text>
                <View style={[styles.RowBetween, { width: '100%' }]}>
                    <Button NotFill Title='متابعة التسوق' onPress={() => {
                        dispatch(AppSlice.changeAdded(false))
                        setTimeout(() => {
                            navigation.replace('App')
                        }, 400);
                    }} style={{ width: '47%' }} />
                    <Button Title='تتتبع الطلب' onPress={() => {
                        dispatch(AppSlice.changeAdded(false))
                        setTimeout(() => {
                            navigation.replace('History')
                        }, 400);
                    }} style={{ width: '47%' }} />
                </View>
            </View>
        </ReactNativeModal>
    )
}

export default SuccessPay