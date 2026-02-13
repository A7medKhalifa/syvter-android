import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { Chevron, DeSelected, Selected } from 'assets/svgs'
import { Box } from 'assets/images'
import { styles } from '../styles'
import CustomDropDown from 'components/CustomDropDown'

const BoxType = ({
    index,
    selectedInd,
    setselectedInd,
    custom,
    item
}: {
    index?: number
    selectedInd?: number
    setselectedInd?: any;
    custom?: boolean;
    item?: any
}) => {
    return (
        <TouchableOpacity activeOpacity={.8} onPress={() => {
            setselectedInd(index)
        }} style={styles.BoxTypeContainer}>
            <View style={styles.BoxTypeTextContainer}>
                <Text style={styles.BoxTypeTitle}>{item?.name}</Text>
                <View style={styles.priceContainer}>
                    {/* <Text style={styles.discountPrice}>{item?.price} جنية</Text> */}
                    <Text style={styles.price}>{item?.price}جنية</Text>
                </View>

            </View>
            <View style={styles.BoxTypeImageContainer}>
                <Image source={{uri: item?.image}} style={styles.BoxTypeImage} />
            </View>
            {
                selectedInd == index ?
                    <Selected height={24} width={24} />
                    :
                    <DeSelected width={24} />
            }
        </TouchableOpacity>
    )
}

export default BoxType