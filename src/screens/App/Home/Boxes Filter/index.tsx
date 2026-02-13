import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { FlatList, ScrollView, View } from 'react-native'
import GeneralThunks from 'store/general/thunks'
import TitleBackHeader from 'components/TitleBackHeader'
import GeneralSlice, { selectAttributes, selectFilterCategories, selectFilterRating, selectFilterValues, selectSearchTitle } from 'store/general'
import { useAppDispatch, useAppSelector } from 'store/store'
import { styles } from './styles'
import FilterModal from './components/FilterModal';
import Item from './components/Item'
import Button from 'components/Button'
import { useNavigation } from '@react-navigation/native'
import AppThunks from 'store/app/thunks'

const BoxesFilterScreen = () => {
    const navigation = useNavigation()
    const dispatch = useAppDispatch()
    const attributes = useAppSelector(selectAttributes)
    const values = useAppSelector(selectFilterValues)
    const FilterCategories = useAppSelector(selectFilterCategories)
    const SearchTitle = useAppSelector(selectSearchTitle)
    const FilterRating = useAppSelector(selectFilterRating)
    const [ind, setInd] = React.useState<any>(null)
    const [load, setLoad] = React.useState<any>(null)
    const [Index, setIndex] = React.useState<any>(null)
    const [visable, setVisable] = React.useState<any>(false)
    const [priceRange, setPriceRange] = React.useState<any>(null)
    const [searched, setSearched] = React.useState<any>(false)
    const Attributes = Object?.entries(attributes)?.map(([key, value]) => ({ key, value }))
    React.useEffect(() => {
        dispatch(GeneralThunks.doGetAttributes())
        dispatch(AppThunks.doGetCategories(`?page=${1}`))
    }, [])

    const _filter = () => {
        setLoad(true)
        dispatch(GeneralSlice.changeSearchResults([]))
        dispatch(GeneralThunks.doSearchInBoxes({
            search: SearchTitle,
            filters: values,
            price_from: parseInt(priceRange?.split('-')[0].trim()),
            price_to: parseInt(priceRange?.split('-')[1].trim()),
            categories: FilterCategories.map((obj: any) => obj?.id),
            rating: FilterRating
        })).then(() => {
            setLoad(false)
            setSearched(true)
        })
    }
    React.useEffect(() => {
        searched && navigation.goBack()
    }, [searched])


    return (
        <SafeAreaView edges={['top']} style={styles.Container}>
            <TitleBackHeader Title='فلتر البحث' />
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ height: 20 }} />
                <Item Title='الفئة' SubTitle={FilterCategories?.length == 0 ? 'اختر الفئة' : FilterCategories.map((obj: any) => obj?.name)} onPress={() => { setInd(0), setVisable(true) }} />
                <View style={styles.divider} />
                <Item Title='السعر' SubTitle={priceRange == null ? 'اختر السعر' : priceRange} onPress={() => { setInd(1), setVisable(true) }} />
                {Attributes?.length != 0 && <View style={styles.divider} />}
                <FlatList
                    data={Attributes}
                    scrollEnabled={false}
                    style={{ flexGrow: 0 }}
                    ItemSeparatorComponent={() => <View style={styles.divider} />}
                    renderItem={({ item, index }) => <Item SubTitle={values?.filter((element: any) => (Attributes[index]?.value)?.includes(element))?.length == 0 ? `اختر ${item.key}` : (values?.filter((element: any) => (Attributes[index]?.value)?.includes(element)))?.join(' , ')} Title={item.key} onPress={() => { setInd(index + 2), setIndex(index), setVisable(true) }} />}
                />
                {Attributes?.length != 0 && <View style={styles.divider} />}
                <Item SubTitle={FilterRating == null ? 'اختر التقييم' : `من ${FilterRating} نجوم`} Title='التقييم' onPress={() => { setInd(Attributes?.length + 2), setVisable(true) }} />
                <View style={{ height: 30 }} />
            </ScrollView>
            <View style={styles.ButtonContainer}>
                <Button style={{ width: '38%' }} NotFill Title='إعادة تعيين' onPress={() => {
                    dispatch(GeneralSlice.changeFilterValues([]))
                    dispatch(GeneralSlice.changeFilterCategories([]))
                    dispatch(GeneralSlice.changeFilterRating(null))
                    setPriceRange(null)
                }} />
                <Button load={load} style={{ width: '58%' }} Title='تصفية' onPress={() => { _filter() }} />
            </View>
            <FilterModal setPriceRange={setPriceRange} values={values} Attributes={Attributes} visable={visable} setVisable={setVisable} setInd={setInd} setIndex={setIndex} ind={ind} Index={Index} />
        </SafeAreaView>
    )
}

export default BoxesFilterScreen