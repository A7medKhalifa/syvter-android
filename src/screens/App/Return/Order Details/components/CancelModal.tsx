import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { CancelAvatar } from 'assets/images'
import { styles } from '../styles'
import Button from 'components/Button'

const CancelModal = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={CancelAvatar} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>بجد عايز تلغى الطلب؟</Text>
                <Text style={styles.SuccessSubTitle}>الحاجات بتغلى صدقني هتندم انت حر بقا</Text>
                <View style={[styles.RowBetween, { width: '100%' }]}>
                    <Button NotFill Title='هلغى الطلب معلش' onPress={() => { setIsVisable(false) }} style={{ width: '47%' }} />
                    <Button Title='لا . خلاص' onPress={() => { setIsVisable(false) }} style={{ width: '47%' }} />
                </View>
            </View>
        </RnModal>
    )
}

export default CancelModal