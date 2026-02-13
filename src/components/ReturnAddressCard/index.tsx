import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { AddressLocation, Checked, EditAddress, Unchecked } from 'assets/svgs'
import { styles } from './styles'
import { useNavigation } from '@react-navigation/core'
import AppThunks from 'store/app/thunks'
import { useAppDispatch } from 'store/store'
import AppSlice from 'store/app'
import AuthThunks from 'store/auth/thunks'

const AddressCard = ({
    selectedIndex,
    index,
    setSelectedIndex,
    item
}: {
    selectedIndex?: number;
    index?: number;
    setSelectedIndex?: any
    item?: any;
}) => {
    const dispatch = useAppDispatch()
    const { navigate } = useNavigation<any>()
    const ChangeMain = () => {
        const formdata = new FormData()

        formdata.append('_method', 'PATCH')
        formdata.append('main', 1)
        formdata.append('label', item.label)
        formdata.append('country_id', item.country?.id)
        formdata.append('city_id', item.city?.id)
        formdata.append('area_id', item.area?.id)
        formdata.append('details', item.details)
        formdata.append('map_pin', item?.map_pin)

        dispatch(AppThunks.doUpdateAddresses({ id: item?.id, data: formdata })).then(() => {
            dispatch(AppThunks.doGetAddresses())
            dispatch(AuthThunks.doGetMyProfile())
        })
    }
    return (
        <View style={styles.container}>
            <View style={styles.TopContainer}>
                <EditAddress onPress={() => {
                    navigate('AddAddress', { data: item })
                    dispatch(AppSlice.changeisDone(false))
                }} width={'8%'} />
                <View style={styles.TextContainer}>
                    <Text numberOfLines={1} style={styles.Title}>{item?.label}</Text>
                    <Text numberOfLines={2} style={styles.description}>{item?.country?.name}, {item?.city?.name}, {item?.area?.name}, {item?.details}</Text>
                </View>
                <AddressLocation width={'17%'} />
            </View>
            <View style={styles.Divider} />
            <TouchableOpacity activeOpacity={.8} onPress={() => item?.main != 1 && ChangeMain()} style={styles.RowEnd}>
                <Text style={styles.Address}>عنواني الاساسي</Text>
                {item?.main != 1 ?
                    <Unchecked />
                    :
                    <Checked />
                }
            </TouchableOpacity>
        </View>
    )
}

export default AddressCard