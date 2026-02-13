import { View, Text, FlatList, ScrollView, TouchableOpacity, Platform } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { styles } from './styles'
import TitleBackHeader from 'components/TitleBackHeader'
import Card from 'screens/App/Cart/Order Details/components/Card'
import { UnCheckBox, CheckBox } from 'assets/svgs'
import Button from 'components/Button'
import { useNavigation, useRoute } from '@react-navigation/native'
import Toast from 'react-native-root-toast';

const ReturnScreen = () => {
    const { data }: any = useRoute().params
    const navigation = useNavigation<any>()
    const [SelectedArray, setSelectedArray] = React.useState<any>([])

    const handleSelect = (item: any) => {
        const arr = [...SelectedArray]
        const Ind = arr?.findIndex(obj => obj === item)
        Ind !== -1 ? arr.splice(Ind, 1) : arr?.push(item)
        setSelectedArray(arr)
    }

    const _Submit = () => {
        if (SelectedArray.length == 0) {
            Toast.show('اختار اللي عايز ترجعه', {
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
            navigation.navigate('ReturnReason', { data, SelectedArray: SelectedArray })
        }
    }
    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <TitleBackHeader Title='ارجاع الطلب' />
                <Text style={styles.sectionTitle}>اختار اللي عايز ارجعه تاني ولا يهمك</Text>
                <View style={styles.MainDivider} />
                <FlatList
                    data={data?.products}
                    scrollEnabled={false}
                    style={{ marginTop: 5, flexGrow: 0 }}
                    ItemSeparatorComponent={() => <View style={styles.MainDivider} />}
                    renderItem={({ item }) => (
                        <TouchableOpacity activeOpacity={.8} onPress={() => { handleSelect(item) }} style={styles.CardsContainer}>
                            <View style={styles.smallContainer}>
                                <Card item={item} disabled />
                            </View>
                            {SelectedArray?.findIndex((obj: any) => obj === item) != -1 ? <CheckBox width={20} height={20} /> : <UnCheckBox width={20} height={20} />}
                        </TouchableOpacity>
                    )}
                />
                <View style={{ height: 20 }} />
            </ScrollView>
            <View style={styles.BottomButtonsContainer}>
                <Button Title='التالى' onPress={() => { _Submit() }} />
            </View>
        </SafeAreaView>
    )
}

export default ReturnScreen