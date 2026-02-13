import { View, Text, Platform, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import DetailLine from '../Main Cart/Components/DetailLine'
import { Checked, Unchecked, DashedLine, DeliveredTo, ActiveToggle, SelectDate } from 'assets/svgs'
import Button from 'components/Button'
import SuccessPay from './components/SuccessPay'
import FailPay from './components/FailPay'

const ReciptScreen = () => {
    const [check, setCheck] = React.useState(false)
    const [isMonth, setIsMonth] = React.useState(false)
    const [isVisible, setIsVisable] = React.useState(false)
    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            {/* <SuccessPay isVisible={isVisible} setIsVisable={setIsVisable} /> */}
            <FailPay isVisible={isVisible} setIsVisable={setIsVisable} />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.Title}>فاتورة الطلب</Text>
                <View style={styles.DetailsContainer}>
                    <DetailLine Title={'عدد البوكسات'} Value={2} />
                    <DetailLine Title={'سعر البوكسات'} Value={'265.00 جنية'} />
                    <DetailLine Title={'الخصومات'} Value={'- 50.00 جنية'} />
                    <DetailLine Title={'رسوم التوصيل'} Value={'+ 10.00 جنية'} />
                    <DetailLine Title={'الضريبة المضافة 15%'} Value={'15.00 جنية'} />
                    <DetailLine last Title={'نقاط هدايا التوفير'} Value={'( 10 نقاط هدية )'} />
                    <DashedLine style={{ marginVertical: 20 }} />
                    <View style={styles.RowBetween}>
                        <Text style={styles.TotalAmount}>240.00 ر.س</Text>
                        <Text style={styles.TotalTitle}>السعر الاجمالي</Text>
                    </View>
                </View>
                <Text style={styles.Title}>عنوان التوصيل</Text>
                <View style={[styles.DetailsContainer, { borderColor: '#EAEAEA' }]}>
                    <View style={styles.HeaderRightContainer}>
                        <View style={styles.HeaderTextContainer}>
                            <Text style={styles.DeliveredToText}>الشحن الى</Text>
                            <Text style={styles.DeliveredToPlace}>عنواني الاساسي حاليا المضاف مسبقا..</Text>
                        </View>
                        <DeliveredTo />
                    </View>
                    <View style={styles.divider} />
                    <TouchableOpacity activeOpacity={.8} onPress={() => { setCheck(v => !v) }} style={[styles.Row, { justifyContent: 'flex-end' }]}>
                        <Text style={styles.FastDelivary}>توصيل سريع <Text style={styles.FastDelivary2}>(يتضمن تكلفة إضافية 25 جنية)</Text></Text>
                        {check ? <Checked /> : <Unchecked />}
                    </TouchableOpacity>
                </View>
                
                <Text style={styles.Title}>اعادة الطلب بشكل تلقائي</Text>
                <View style={[styles.DetailsContainer, { borderColor: '#EAEAEA' }]}>
                    <View style={styles.RowBetween}>
                        <ActiveToggle />
                        <View style={styles.HeaderRightContainer}>
                            <View style={styles.HeaderTextContainer}>
                                <Text style={styles.DeliveredToText}>تحديد التاريخ</Text>
                                <Text style={styles.DeliveredToPlace}>اضغط لتحديد تاريخ اعادة الطلب بشكل تلقائي </Text>
                            </View>
                            <SelectDate />
                        </View>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.RowBetween}>
                        <TouchableOpacity activeOpacity={.8} onPress={() => { setIsMonth(v => !v) }} style={[styles.Row, { justifyContent: 'flex-end' }]}>
                            <Text style={styles.FastDelivary}>ارسال الطلب اسبوعيا </Text>
                            {!isMonth ? <Checked /> : <Unchecked />}
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={.8} onPress={() => { setIsMonth(v => !v) }} style={[styles.Row, { justifyContent: 'flex-end' }]}>
                            <Text style={styles.FastDelivary}>ارسال الطلب شهريا</Text>
                            {isMonth ? <Checked /> : <Unchecked />}
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.BottomButtonsContainer}>
                <Button Title='دفع' onPress={() => { setIsVisable(true) }} />
            </View>
        </SafeAreaView>
    )
}

export default ReciptScreen