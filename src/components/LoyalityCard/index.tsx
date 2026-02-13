import { View, Text, Image, ViewStyle, Platform } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { Star } from 'assets/svgs'
import { useAppSelector } from 'store/store'
import { selectUserData } from 'store/auth'
import { TouchableOpacity } from 'react-native-gesture-handler'
import { useNavigation } from '@react-navigation/native'
import { isInt } from 'theme/HF'

const LoyalityCard = ({
    style,
    item
}: {
    style?: ViewStyle
    item?: any
}) => {
    const [imgs, setImgs] = React.useState<any>([])
    const user = useAppSelector(selectUserData)
    const navigation = useNavigation<any>()
    const getImgs = () => {
        const images = []
        for (let i = 0; i < item?.product?.items?.length; i++) {
            images.push(item?.product?.items[i]?.image)
        }
        setImgs(images)
    }
    React.useEffect(() => {
        getImgs()
    }, [item])
    return (
        <>
            {(item?.price > user?.points) && < View style={styles.shadow} />}
            <TouchableOpacity disabled={item?.price > user?.points} activeOpacity={.8} onPress={() => navigation.navigate('BoxDetails', { id: item?.product?.id, type: 'back', reward: item?.id })} style={[styles.CardContainer, style]}>
                <View style={styles.TopCard}>
                    <View style={Platform.OS == 'ios' ? styles.NewContainer : styles.NewContainer2}>
                        <Text style={styles.NewValue}>مجاني</Text>
                    </View>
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
                <View style={styles.BottomCard}>
                    <Text numberOfLines={2} style={styles.Title}>{item?.product?.name}</Text>
                    <Text style={styles.Counter}>عدد المنتجات داخل البوكس “ {item?.product?.items?.length} “</Text>
                    <View style={styles.RowBetween}>
                        <Text style={styles.Points}>{item?.price} نقطة</Text>
                        <View style={styles.Row}>
                            <Star />
                            <Text style={styles.Rate}>{item?.product?.rating == null ? 0 : (isInt(item?.product?.rating) ? item?.product?.rating : item?.product?.rating?.toFixed(1))}</Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        </>
    )
}

export default LoyalityCard