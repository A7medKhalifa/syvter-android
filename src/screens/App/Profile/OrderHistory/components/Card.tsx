import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { HistoryIcon, HistoryArrow, ActiveToggle, ActiveRepetOrder, ActiveRepetTimer } from 'assets/svgs'
import { styles } from '../styles'
import { FormatInArabic, StatuesText, StatuesTextColors } from 'theme/HF'
import { useNavigation } from '@react-navigation/native'

const Card = ({
    item
}: {
    item?: any
}) => {
    const navigation = useNavigation<any>()
    return (
        <TouchableOpacity activeOpacity={.9} onPress={() => { navigation.navigate('OrderDetail', { id: item?.id , type: 'order'}) }} style={styles.CardContainer}>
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
                    <Text style={styles.OrderStatues1}>حالة الطلب :<Text style={[styles.OrderStatues2, { color: StatuesTextColors(item?.status) }]}> {StatuesText(item?.status)}</Text></Text>
                </View>
                {/* <View style={styles.Row}>
                    <ActiveToggle height={25} style={{ marginTop: 5, marginRight: 5 }} />
                    <Text style={styles.OrderStatues1}>تكرار الطلب</Text>
                </View> */}
            </View>
            {/* <View style={styles.Divider} />
            <View style={styles.TopCardContainer}>
                <View style={styles.Row}>
                    <View style={[styles.TopCardTextContainer, { height: 38, }]}>
                        <Text style={styles.OrderStatues1}>تكرار الطلب تلقائي</Text>
                        <Text style={styles.OrderDate}>يتم التكرار خلال كل شهر</Text>
                    </View>
                    <ActiveRepetOrder />
                </View>
                <View style={styles.Row}>
                    <View style={[styles.TopCardTextContainer, { height: 38, }]}>
                        <Text style={styles.OrderStatues1}>موعد التكرار</Text>
                        <Text style={styles.OrderDate}>25 / 2 / 2024</Text>
                    </View>
                    <ActiveRepetTimer />
                </View>
            </View> */}
        </TouchableOpacity >
    )
}

export default Card