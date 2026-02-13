import { View, Text } from 'react-native'
import React from 'react'
import { Star } from 'assets/svgs'
import { useAppSelector } from 'store/store'
import { selectRatingDetails } from 'store/app'
import { styles } from '../styles'

const Rate = ({
    num,
    rate
}: {
    num?: number;
    rate?: any
}) => {
    const RatingDetails = useAppSelector(selectRatingDetails)
    return (
        <View style={styles.RateContainer}>
            <View style={styles.RowReverse}>
                <Star height={13} width={13} />
                <Text style={styles.SliderCount}>{num}</Text>
                <View style={styles.Slider}>
                    <View style={[styles.sliderContain, { width: `${((rate / RatingDetails?.total_ratings) * 100)}%`, }]}></View>
                </View>
            </View>
            <Text style={styles.RateCount}>{rate}</Text>
        </View>
    )
}

export default Rate