import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '../styles'
import { Colors } from 'theme/colors'
import { BackArrow, Star } from 'assets/svgs'
import { useNavigation } from '@react-navigation/native'
import { useAppSelector } from 'store/store'
import { selectRatingDetails } from 'store/app'
import { isInt } from 'theme/HF'

const Header = () => {
    const { goBack } = useNavigation<any>()
    const RatingDetails = useAppSelector(selectRatingDetails)
    return (
        <View style={styles.BackContainer}>
            <View style={styles.HeaderTitleContainer}>
                <Text style={styles.HeaderTitle}>تقييمات المستخدمين</Text>
                <View style={styles.Row}>
                    <Text style={[styles.RatingHeaderCounter]}>({RatingDetails?.total_ratings} مراجعات)</Text>
                    <Text style={[styles.RatingHeader]}>{RatingDetails?.average_rating == null ? 0 : isInt(RatingDetails?.average_rating) ? RatingDetails?.average_rating : RatingDetails?.average_rating?.toFixed(1)}</Text>
                    <Star height={17} width={17} />
                </View>
            </View>
            <TouchableOpacity onPress={() => goBack()} activeOpacity={.8} style={styles.BackButton}>
                <BackArrow stroke={Colors.black} />
            </TouchableOpacity>
        </View>
    )
}

export default Header