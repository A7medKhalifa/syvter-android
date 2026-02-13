import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import RnModal from 'react-native-modal'
import { LoginAvatar } from 'assets/images'
import { styles } from './styles'
import Button from 'components/Button'
import { useNavigation } from '@react-navigation/native'
import { CloseModal } from 'assets/svgs'

const AuthModal = ({
    isVisible,
    setIsVisable
}: {
    isVisible?: boolean;
    setIsVisable?: any
}) => {
    
    const navigation = useNavigation<any>()
    return (
        <RnModal isVisible={isVisible}>
            <View style={styles.SuccessContainer}>
                <TouchableOpacity activeOpacity={.8} onPress={() => setIsVisable(false)} style={styles.closeModal}>
                    <CloseModal />
                </TouchableOpacity>
                <Image source={LoginAvatar} style={styles.SuccessImage} />
                <Text style={styles.SuccessTitle}>انت ازاي مش مسجل عندنا</Text>
                <Text style={styles.SuccessSubTitle}>للاستفادة الكاملة من تطبيقنا والاستمتاع بكافة ميزاته، يُرجى إنشاء حساب جديد أو تسجيل الدخول إلى حسابك الحالي</Text>
                <Button Title='إنشاء حساب جديد' onPress={() => {
                    setIsVisable(false)
                    setTimeout(() => {
                        navigation.replace('Auth')
                    }, 400);
                }} />
            </View>
        </RnModal>
    )
}

export default AuthModal