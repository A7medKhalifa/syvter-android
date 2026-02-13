import { ImageBackground } from 'react-native'
import React from 'react'
import SwiperFlatList from 'react-native-swiper-flatlist'
import { styles } from '../styles'
import { Colors } from 'theme/colors'
import { useAppSelector } from 'store/store'
import { selectProductDetails } from 'store/app'

const ImageSlider = () => {
    const Data = useAppSelector(selectProductDetails)
    const [imgs, setImgs] = React.useState<any>([])
    const getImgs = () => {
        const images = []
        for (let i = 0; i < Data?.items?.length; i++) {
            images.push(Data?.items[i]?.image)
        }
        setImgs(images)
    }
    React.useEffect(() => {
        getImgs()
    }, [Data])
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
            data={imgs}
            renderItem={({ item }) => (
                <>
                    <ImageBackground
                        resizeMode='contain'
                        source={{ uri: item }}
                        style={styles.SliderImage}
                    />
                </>
            )
            }
        />
    )
}

export default ImageSlider