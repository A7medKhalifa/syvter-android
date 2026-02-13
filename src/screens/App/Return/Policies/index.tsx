import { View, Text, ScrollView, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import TitleBackHeader from 'components/TitleBackHeader'
import { styles } from './styles'
import Button from 'components/Button'
import { useNavigation, useRoute } from '@react-navigation/native'

const PoliciesScreen = () => {
    const { data, selectedId, Data, SelectedArray }: any = useRoute().params
    const navigation = useNavigation<any>()
    const _sendData = {
        "payment_method": data?.payment_status, // 1 Online, 2 Cash
        "user_address_id": selectedId,
        "order_id": data?.id,
        "products": Data
    }


    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TitleBackHeader Title='ارجاع الطلب' />
                <Text style={styles.sectionTitle}>تعليمات ارجاع البوكس والشروط والاحكام</Text>
                <View style={styles.MainDivider} />
                <FlatList
                    scrollEnabled={false}
                    data={[1, 2, 3, 4, 5, 6, 7, 8]}
                    renderItem={() => (
                        <>
                            <View style={styles.Box}>
                                <Text style={styles.BoxTitle}>هذا النص هو مثال لنص يمكن</Text>
                                <View style={styles.MainDivider} />
                                <Text style={styles.BoxDescription}>هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص</Text>
                            </View>
                        </>
                    )}
                />
                <View style={styles.Fake} />
            </ScrollView>
            <View style={styles.BottomConatiner}>
                <Button NotFill Title='الغاء' onPress={() => { }} style={{ width: '47%' }} />
                <Button Title='موافق , التالى' onPress={() => { navigation.navigate('ReturnOrderDetail', { data: _sendData, SelectedArray, selectedId }) }} style={{ width: '47%' }} />
            </View>
        </SafeAreaView>
    )
}

export default PoliciesScreen