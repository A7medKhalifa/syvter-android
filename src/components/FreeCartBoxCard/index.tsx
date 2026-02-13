import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { Minus, Plus, } from 'assets/svgs'
import FastImage from 'react-native-fast-image'
import AppThunks from 'store/app/thunks'
import { useAppDispatch } from 'store/store'
import { useNavigation } from '@react-navigation/core'

const FreeCartBoxCard = ({
    item
}: {
    item?: any
}) => {
    const dispatch = useAppDispatch()
    const navigation = useNavigation<any>()
    const [imgs, setImgs] = React.useState<any>([])
    const getImgs = () => {
        const images = []
        for (let i = 0; i < item?.items?.length; i++) {
            images.push(item?.items[i]?.image)
        }
        setImgs(images)
    }
    React.useEffect(() => {
        getImgs()
    }, [item])

    const _doUpdateCart = (num: number) => {
        const formdata: any = new FormData();
        formdata.append('reward_id', item?.id)
        formdata.append('quantity', num)
        dispatch(AppThunks.doUpdateRewardCart(formdata)).then(() => {
            dispatch(AppThunks.doGetRewardCart());
        })
    };
    return (
        <View style={styles.BoxCardContainer}>
            <View style={styles.BoxCardInfoContainer}>
                <Text numberOfLines={2} style={styles.BoxCardTitle}>{item?.name}</Text>
                <Text numberOfLines={1} style={styles.BoxCardCategory}>{item?.category?.name}</Text>
                <View style={styles.Divider} />
                <View style={styles.priceContainer}>
                    <Text style={styles.discountPrice}>{item?.price} نقطة</Text>
                </View>

                <View style={styles.RowBetween}>

                    <TouchableOpacity activeOpacity={.8} onPress={() => navigation.navigate('BoxDetails', { id: item?.id, type: 'Notback', reward: null })} style={styles.Button}>
                        <Text style={styles.ButtonTitle}>عرض منتجات البوكس</Text>
                    </TouchableOpacity>
                </View>
                <View style={[styles.RowBetween, { paddingLeft: 20 }]}>
                    <Plus onPress={() => { _doUpdateCart(item?.quantity + 1) }} />
                    <View style={styles.NumContainer}>
                        <Text style={styles.Quantity}>{item?.quantity}</Text>
                    </View>
                    <Minus onPress={() => { _doUpdateCart(item?.quantity - 1) }} />
                </View>



            </View>
            <View style={styles.BoxCardImagesContainer}>
                <FastImage style={styles.BoxCardBigImage} resizeMode='contain' source={{ uri: imgs[0] }} />
                <View style={styles.BoxCardSmallImagesContainer}>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <FastImage resizeMode='contain' style={styles.BoxCardSmallImage} source={{ uri: imgs[1] }} />
                    </View>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <FastImage resizeMode='contain' style={styles.BoxCardSmallImage} source={{ uri: imgs[2] }} />
                    </View>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <FastImage resizeMode='contain' style={styles.BoxCardSmallImage} source={{ uri: imgs[3] }} />
                    </View>
                </View>
            </View>
        </View>
    )
}

export default FreeCartBoxCard