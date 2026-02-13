import React from 'react'
import { styles } from './styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import TitleBackHeader from 'components/TitleBackHeader'
import AddressCard from 'components/AddressCard'
import { FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useAppDispatch, useAppSelector } from 'store/store'
import AppThunks from 'store/app/thunks'
import AppSlice, { selectAddresses } from 'store/app'
import LottieView from 'lottie-react-native'
import { BigLoader } from 'assets/lottie'
import GeneralThunks from 'store/general/thunks'
import { useNavigation, useRoute } from '@react-navigation/native'
import Button from 'components/Button'
import { EmptyAddresses } from 'assets/svgs'
import { Colors } from 'theme/colors'
import Swipeout from "react-native-swipeout";
import ReturnAddressCard from 'components/AddressCard'

const ReturnAddressesScreen = () => {
    const { data, Data, SelectedArray }: any = useRoute().params
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const [selectedIndex, setSelectedIndex] = React.useState(0)
    const [loading, setLoading] = React.useState(true)
    const Addresses = useAppSelector(selectAddresses)
    React.useEffect(() => {
        const RenderFunction = navigation.addListener('focus', () => {
            setLoading(true)
            dispatch(AppThunks.doGetAddresses()).then(() => setLoading(false))
            dispatch(AppSlice.changeisDone(false))
        })
        return RenderFunction
    }, [navigation])

    return (
        loading ?
            <View style={styles.LottieContainer}>
                <LottieView
                    source={BigLoader}
                    style={styles.Lottie}
                    autoPlay
                />
            </View>
            :
            <SafeAreaView edges={['top']} style={styles.Container}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <TitleBackHeader Title='ارجاع الطلب' />
                    <Text style={styles.sectionTitle}>اختيار عنوانك لاستلام البوكس </Text>
                    <View style={styles.MainDivider} />
                    {Addresses?.length == 0 ?
                        <View style={styles.EmptyFav} >
                            <EmptyAddresses />
                            <Text style={styles.EmptyCartTitle}>سجل العناوين فاضي!</Text>
                            <Text style={styles.EmptyCartDescription}>ضيف عناوينك دلوقتي علشان تقدر تطلب اسرع
                                {'\n'} والشحن يكون ارخص 👍</Text>
                        </View>
                        :
                        <FlatList
                            scrollEnabled={false}
                            data={Addresses}
                            showsVerticalScrollIndicator={false}
                            style={{ marginTop: 15 }}
                            ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
                            renderItem={({ index, item }) =>
                                <ReturnAddressCard setSelectedIndex={setSelectedIndex} item={item} selectedIndex={selectedIndex} index={index} />
                            }
                        />
                    }
                    <View style={{ height: 40 }} />
                </ScrollView>
                <Button
                    style={{ marginBottom: 40 }}
                    Title='التالى'
                    onPress={() => { navigation.navigate('ReturnPolicies', { SelectedArray, data, Data, selectedId: Addresses?.[selectedIndex]?.id, }) }}
                />
            </SafeAreaView>
    )
}

export default ReturnAddressesScreen