import { View, Text } from 'react-native'
import React from 'react'
import { styles } from '../styles'
import { Colors } from 'theme/colors'

const DetailLine = ({
    Value,
    Title,
    last
}: {
    Value?: any
    Title?: any
    last?: boolean
}) => {
    return (
        <View style={[styles.DetailLineContainer, { marginBottom: last ? 0 : 9 }]}>
            <Text style={[styles.DetailLineValue, { color: last ? Colors.green : Colors.primary }]}>{Value}</Text>
            <Text style={styles.DetailLineTitle}>{Title}</Text>
        </View>
    )
}

export default DetailLine