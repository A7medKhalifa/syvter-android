import { View, Text, Image } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { RateAvatar } from 'assets/images'
import { styles } from '../styles'
import Button from 'components/Button'
import { useNavigation } from '@react-navigation/native'

const DoneModal = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    const navigation =useNavigation<any>()
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <Image source={RateAvatar} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>شكرا رايك فوق دماغنا والله</Text>
                <Text style={styles.SuccessSubTitle}>هنراجع بس التقييم علشان لو بتشتم نكلمك ونحل المشاكل ولو مبسوط يارب تفضل كدا.</Text>
                <Button Title='روح شوف عروضنا الحلوه بقا' onPress={() => {
                    setIsVisable(false)
                    setTimeout(() => {
                        navigation.navigate('Home')
                    }, 400);
                }} />
            </View>
        </RnModal>
    )
}

export default DoneModal