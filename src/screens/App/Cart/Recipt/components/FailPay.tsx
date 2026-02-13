import { View, Text, Image } from 'react-native'
import React from 'react'
import ReactNativeModal from 'react-native-modal'
import { useAppDispatch } from 'store/store';
import Button from 'components/Button';
import { styles } from '../styles';
import { FailPayImg } from 'assets/images';

const FailPay = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const dispatch = useAppDispatch()
    return (
        <ReactNativeModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={FailPayImg} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>الفيزا شكلها فاضية!</Text>
                <Text style={styles.SuccessSubTitle}>حاول تاني او اتاكد من بيانات الفيزا او اتصل بدعم البنك بتاع الفيزا او جرب طريقة دفع مختلفة.</Text>
                <Button Title='حاول تاني' onPress={() => { setIsVisable(false) }} />
            </View>
        </ReactNativeModal>
    )
}

export default FailPay