import { View, Text, Image, Linking, Platform } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { styles } from '../styles'
import Button from 'components/Button'
import LottieView from 'lottie-react-native'
import { UpdateLottie } from 'assets/lottie'
import { useAppSelector } from 'store/store'
import { selectAppLinks } from 'store/app'

const UpdateModal = ({
    data
}: {
    data?: any
}) => {
    const Links = useAppSelector(selectAppLinks)
    return (
        <RnModal isVisible={true}>
            <View style={styles.SuccessContainer}>
                <LottieView
                    source={UpdateLottie}
                    style={styles.LottieView}
                    autoPlay
                />
                <Image source={{ uri: data?.image }} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>في تحديث دلوقتي الحق شوفه قبل الكل!</Text>
                <Text style={styles.SuccessSubTitle}>يجب التحديث اولا لاستخدام التطبيق</Text>
                <Button Title='تحديث التطبيق' onPress={() => { Linking.openURL(Platform.OS == 'ios' ? Links?.apple : Links?.google) }} style={{ width: '100%' }} />
            </View>
        </RnModal>
    )
}

export default UpdateModal