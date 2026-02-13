import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Chevron } from 'assets/svgs'
import { styles } from '../styles'

const Item = ({
    Title,
    SubTitle,
    onPress
}: {
    Title?: string;
    SubTitle?: string;
    onPress?: () => void
}) => {
    return (
        <TouchableOpacity activeOpacity={.8} onPress={onPress} style={styles.LineContainer}>
            <Chevron height={25} width={25} style={styles.Chevron} />
            <View style={styles.TextContainer}>
                <Text style={styles.Title}>{Title}</Text>
                <Text numberOfLines={1} style={styles.SubTitle}>{SubTitle}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default Item