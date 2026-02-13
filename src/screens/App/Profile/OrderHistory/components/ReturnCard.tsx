import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { HistoryIcon, HistoryArrow, ActiveToggle, ActiveRepetOrder, ActiveRepetTimer } from 'assets/svgs'
import { styles } from '../styles'
import { FormatInArabic, ReturnStatuesText, StatuesText, StatuesTextColors } from 'theme/HF'
import { useNavigation } from '@react-navigation/native'

const ReturnCard = ({
    item
}: {
    item?: any
}) => {
    const navigation = useNavigation<any>()
    return (
        <TouchableOpacity activeOpacity={.9} onPress={() => { navigation.navigate('OrderDetail', { id: item?.id, type: 'return' }) }} style={styles.CardContainer}>
            <View style={styles.TopCardContainer}>
                <View style={[styles.Row, { width: '80%' }]}>
                    <View style={[styles.TopCardTextContainer, { width: '75%' }]}>
                        <Text numberOfLines={1} style={styles.OrderNum}>رقم {item?.code}</Text>
                        <Text style={styles.OrderDate}>{FormatInArabic(item?.created_at)}</Text>
                    </View>
                    <HistoryIcon />
                </View>
                <HistoryArrow />
            </View>
            <View style={styles.Divider} />
            <View style={styles.TopCardContainer}>
                <View style={styles.Row}>
                    <Text style={styles.OrderStatues1}>حالة الطلب :<Text style={[styles.OrderStatues2, { color: StatuesTextColors(item?.status) }]}> {ReturnStatuesText(item?.status)}</Text></Text>
                </View>
            </View>
        </TouchableOpacity >
    )
}

export default ReturnCard