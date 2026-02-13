import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '../styles'
import { useNavigation } from '@react-navigation/native'


const Card = ({
    item,
    disabled
}: {
    item?: any;
    disabled?: boolean
}) => {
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
    return (
        <TouchableOpacity activeOpacity={.8} disabled={disabled} onPress={() => { navigation.navigate('BoxDetails', { id: item?.id, type: 'back', reward: null }) }} style={styles.CardContainer}>
            <View style={styles.CardTextContainer}>
                <Text style={styles.CardTitle}>{item?.name}</Text>
                <Text style={styles.CardCategory}>{item?.category?.name}</Text>
                <View style={styles.RowBetween}>
                    {/* <View style={styles.Row}>
                        <Text style={styles.CardCounter}>  اللون</Text>
                        <View style={styles.CardColor} />
                    </View> */}
                    {/* <Text style={styles.CardNum}> 2 <Text style={styles.CardCounter}>الحجم</Text></Text> */}
                    <Text style={styles.CardCounter}>العدد <Text style={styles.CardNum}>{item?.items?.length}</Text></Text>
                    {item?.discount_price == null ?
                        <Text style={styles.CardPrice}>{item?.price} جنية</Text>
                        :
                        <View style={styles.PriceContainer}>
                            <Text style={styles.Price}>{(item?.price)?.toFixed(1)} جنية</Text>
                            <Text style={styles.DiscoutPrice}>{(item?.discount_price)?.toFixed(1)} جنية</Text>
                        </View>
                    }
                </View>
            </View>
            <View style={styles.CardImagesContainer}>
                <Image style={styles.BoxCardBigImage} source={{ uri: imgs[0] }} />
                <View style={styles.BoxCardSmallImagesContainer}>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <Image style={styles.BoxCardSmallImage} source={{ uri: imgs[1] }} />
                    </View>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <Image style={styles.BoxCardSmallImage} source={{ uri: imgs[2] }} />
                    </View>
                    <View style={styles.BoxCardSmallImageContainer}>
                        <Image style={styles.BoxCardSmallImage} source={{ uri: imgs[3] }} />
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default Card