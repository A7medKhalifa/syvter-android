import { View, Image, ImageBackground, TouchableOpacity, Linking } from 'react-native'
import React from 'react'
import SwiperFlatList from 'react-native-swiper-flatlist'
import { styles } from '../styles'
import { Colors } from 'theme/colors'
import { useNavigation } from '@react-navigation/native'

const ImageSlider = ({ data }: { data?: any }) => {
    const { navigate } = useNavigation<any>()
    return (
        <SwiperFlatList
            style={styles.SwiperFlatList}
            autoplay
            autoplayDelay={3}
            autoplayLoop
            index={2}
            paginationStyleItemActive={styles.activeDotStyle}
            paginationStyleItemInactive={styles.dotStyle}
            paginationDefaultColor={'transparent'}
            paginationStyleItem={styles.dotStyle}
            paginationActiveColor={Colors.primary}
            showPagination
            data={data}
            renderItem={({ item }) => (
                <TouchableOpacity activeOpacity={1} onPress={() => { item?.link != null ? Linking.openURL(item?.link) : item?.product_id != null ? navigate('BoxDetails', { id: item?.product_id, type: 'Notback', reward: null }) : null }}>
                    <Image
                        source={{ uri: item?.image }}
                        style={styles.SliderImage}
                    />
                </TouchableOpacity>
            )
            }
        />
    )
}

export default ImageSlider