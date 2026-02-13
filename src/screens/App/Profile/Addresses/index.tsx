import React from 'react'
import { styles } from './styles'
import { SafeAreaView } from 'react-native-safe-area-context'
import TitleBackHeader from 'components/TitleBackHeader'
import AddressCard from 'components/AddressCard'
import { FlatList, ScrollView, Text, View } from 'react-native'
import { useAppDispatch, useAppSelector } from 'store/store'
import AppThunks from 'store/app/thunks'
import AppSlice, { selectAddresses } from 'store/app'
import LottieView from 'lottie-react-native'
import { BigLoader } from 'assets/lottie'
import GeneralThunks from 'store/general/thunks'
import { useNavigation } from '@react-navigation/native'
import Button from 'components/Button'
import { EmptyAddresses } from 'assets/svgs'
import { Colors } from 'theme/colors'
import Swipeout from "react-native-swipeout";

const AddressesScreen = () => {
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
            dispatch(GeneralThunks.doGetCountries())
        })
        return RenderFunction
    }, [navigation])
    var swipeoutBtns = (item: any) => [
        {
            text: 'حذف',
            backgroundColor: Colors.error,
            onPress: () => {
                dispatch(AppThunks.doDeleteAddress(item?.id)).then(() => {
                    dispatch(AppThunks.doGetAddresses())
                })
            }
        },
    ]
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
                    <TitleBackHeader Title='عناويني' />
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
                            style={{ marginTop: 35 }}
                            ItemSeparatorComponent={() => <View style={{ height: 15 }} />}
                            renderItem={({ index, item }) =>
                                <Swipeout style={styles.Swipeout} autoClose right={swipeoutBtns(item)}>
                                    <AddressCard setSelectedIndex={setSelectedIndex} item={item} selectedIndex={selectedIndex} index={index} />
                                </Swipeout>
                            }
                        />
                    }
                    <View style={{ height: 40 }} />
                </ScrollView>
                <Button
                    style={{ marginBottom: 40 }}
                    Title='اضافة عنوان جديد'
                    onPress={() => {
                        navigation.navigate('AddAddress', { data: null })
                        dispatch(AppSlice.changeisDone(false))
                    }}
                />
            </SafeAreaView>
    )
}

export default AddressesScreen