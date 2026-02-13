import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'
import { styles } from '../styles'
import { Colors } from 'theme/colors'
import { Discount } from 'assets/svgs'

const Input = ({
    onPress,
    value,
    setValue,
    disabled
}: {
    onPress?: () => void
    value?: any
    setValue?: any
    disabled?: boolean
}) => {
    return (
        <View style={styles.PromoContainer}>
            <TouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={.8}>
                <Text style={styles.PromoButton}>تطبيق</Text>
            </TouchableOpacity>
            <View style={styles.PromoInputContainer}>
                <TextInput
                    editable={!disabled}
                    value={value}
                    onChangeText={(val: any) => setValue(val)}
                    placeholder='اضافة كوبون خصم'
                    placeholderTextColor={Colors.border2}
                    style={styles.PromoInput}
                />
                <Discount />
            </View>
        </View>
    )
}

export default Input