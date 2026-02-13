import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from './styles'
import { AirbnbRating } from 'react-native-ratings';
import { Colors } from 'theme/colors';
import { DateFormatter } from 'theme/HF';
import ViewImage from 'components/ViewImage';
import FastImage from 'react-native-fast-image';

const RatingBox = ({
    item
}: {
    item?: any
}) => {
    console.error(item);
    
    const [isVisible, setIsVisible] = React.useState(false)
    const [ind, setInd] = React.useState<any>(null)
    React.useEffect(() => {
        ind != null && setIsVisible(true)
    }, [ind])

    React.useEffect(() => {
        isVisible === false && setInd(null)
    }, [isVisible])
    return (
        <View style={styles.container}>
            <ViewImage setIsVisible={setIsVisible} isVisible={isVisible} link={item?.images[ind]} />
            <View style={styles.RowBetween}>
                <Text style={styles.Date}>{DateFormatter(item?.created_at)}</Text>
                <View style={styles.Row}>
                    <View style={styles.NameContainer}>
                        <Text style={styles.Name}>{item?.user_name}</Text>
                        <AirbnbRating
                            defaultRating={5 - item?.rate}
                            size={15}
                            count={5}
                            showRating={false}
                            isDisabled={true}
                            selectedColor={Colors.border2}
                            unSelectedColor={'#f1c40f'}
                            starContainerStyle={{ width: 85, justifyContent: 'space-around' }}
                        />
                    </View>
                    <Image style={styles.Avatar} source={{ uri: item?.user_image }} />
                </View>
            </View>

            <View style={styles.divider} />
            <Text style={styles.description}>{item?.comment}</Text>
            {item?.images && <View style={styles.ImagesContainer}>
                {item?.images?.map((item: any, index: any) => (
                    <>
                        <TouchableOpacity activeOpacity={.8} onPress={() => { setInd(index) }}>
                            <FastImage style={styles.RateImage} source={{ uri: item }} />
                        </TouchableOpacity>
                    </>
                ))}
            </View>}
        </View>
    )
}

export default RatingBox