import { View, Text, ScrollView, FlatList, TextInput, TouchableOpacity, Platform } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import Card from 'screens/App/Cart/Order Details/components/Card'
import Button from 'components/Button'
import { UnCheckBox, CheckBox } from 'assets/svgs'
import { useNavigation, useRoute } from '@react-navigation/native'
import Toast from 'react-native-root-toast';

const ReturnReasonScreen = () => {
    const navigation = useNavigation<any>()
    const { data, SelectedArray }: any = useRoute().params
    const [value, setValue] = React.useState('')
    const [Index, setIndex] = React.useState(0)
    const [reasons, setReasons] = React.useState<any>([])
    const [Data, setData] = React.useState<any>([])

    const handleSelect = (item: any) => {
        const arr = [...reasons]
        const Ind = arr?.findIndex(obj => obj === item)
        Ind !== -1 ? arr.splice(Ind, 1) : arr?.push(item)
        setReasons(arr)
    }
    const _Submit = () => {
        if (reasons?.length == 0) {
            Toast.show('من فضلك اختار السبب', {
                duration: Toast.durations.LONG,
                position: Toast.positions.TOP,
                shadow: false,
                animation: true,
                hideOnPress: true,
                delay: 0,
                opacity: 1,
                containerStyle: {
                    marginTop: Platform.OS == 'ios' ? 22 : 0,
                    backgroundColor: '#FF2E00'
                }
            })
        } else {
            if (reasons?.includes('سبب اخر')) {
                if (value == '') {
                    Toast.show('من فضلك اكتب السبب', {
                        duration: Toast.durations.LONG,
                        position: Toast.positions.TOP,
                        shadow: false,
                        animation: true,
                        hideOnPress: true,
                        delay: 0,
                        opacity: 1,
                        containerStyle: {
                            marginTop: Platform.OS == 'ios' ? 22 : 0,
                            backgroundColor: '#FF2E00'
                        }
                    })
                } else {
                    const arr: any = [...Data]
                    const Ind = arr?.findIndex((obj: any) => obj?.item === arr?.item)
                    Ind !== -1 ?
                        arr.splice(Ind, 1)
                        :
                        arr.push({ item: SelectedArray[Index], return_reason: reasons?.map((item: any) => item.replace("سبب اخر", value)) })

                    setData(arr)
                    setIndex(ind => ind + 1)
                    setReasons([])
                    setValue('')
                }
            } else {
                if (Index < SelectedArray?.length) {
                    if (Index == SelectedArray?.length - 1) {
                        const arr: any = [...Data]
                        const Ind = arr?.findIndex((obj: any) => obj?.item === arr?.item)
                        Ind !== -1 ?
                            arr.splice(Ind, 1)
                            :
                            arr.push({ item: SelectedArray[Index], return_reason: reasons?.map((item: any) => item.replace("سبب اخر", value)) })

                        navigation.navigate('ReturnAddresses', { data, Data: arr, SelectedArray })
                    } else {
                        const arr: any = [...Data]
                        const Ind = arr?.findIndex((obj: any) => obj?.item === arr?.item)
                        Ind !== -1 ?
                            arr.splice(Ind, 1)
                            :
                            arr.push({ item: SelectedArray[Index], return_reason: reasons?.map((item: any) => item.replace("سبب اخر", value)) })
                        setData(arr)
                        setIndex(ind => ind + 1)
                        setReasons([])
                    }
                } else {
                    setIndex(ind => ind + 1)
                }
            }
        }
    }
    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TitleBackHeader Title='ارجاع الطلب' />
                <Text style={styles.sectionTitle}>المنتجات ( {Index + 1}/{SelectedArray?.length} )</Text>
                <View style={styles.MainDivider} />
                <Card item={SelectedArray[Index]} />
                <Text style={styles.section2Title}>ما هو السبب الأكبر وراء رغبتك في الإلغاء؟</Text>
                <FlatList
                    data={['البوكس غالى جدا عليا', 'البوكس جاي فيه مشكلة او مفتوح مسبقا.', 'فى مشكلة في بيانات الطلب.', 'سبب اخر']}
                    style={{ marginTop: 20 }}
                    ItemSeparatorComponent={() => (<View style={styles.MainDivider} />)}
                    renderItem={({ item }) => (
                        <TouchableOpacity onPress={() => { handleSelect(item) }} activeOpacity={.8} style={styles.RowEnd}>
                            <Text style={styles.ReasonTitle}>{item}</Text>
                            {reasons?.findIndex((obj: any) => obj === item) == -1 ? <UnCheckBox /> : <CheckBox />}
                        </TouchableOpacity>
                    )}
                />
                <TextInput
                    style={styles.input}
                    placeholder='هل هناك مشكلة تحتاج إلى شرح؟ '
                    value={value}
                    onChangeText={text => setValue(text)}
                    multiline={true}
                    underlineColorAndroid='transparent'
                />
                <View style={{ height: 20 }} />
            </ScrollView>
            <View style={styles.BottomButtonsContainer}>
                <Button Title='التالى' onPress={() => { _Submit() }} />
            </View>
        </SafeAreaView>
    )
}

export default ReturnReasonScreen